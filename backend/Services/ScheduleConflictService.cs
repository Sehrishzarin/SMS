using EduManage.Api.Database;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace EduManage.Api.Services
{
    public class ScheduleConflictService : IScheduleConflictService
    {
        private readonly AppDbContext _context;

        public ScheduleConflictService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<(bool HasConflict, string ConflictType, string ConflictDetails)> CheckTimetableConflictAsync(
            Guid teacherId, Guid classroomId, Guid periodSlotId, int dayOfWeek, string academicYear, Guid? excludeTimetableSlotId = null)
        {
            var query = _context.TimetableSlots
                .Include(t => t.CourseAssignment)
                    .ThenInclude(ca => ca.Classroom)
                .Include(t => t.CourseAssignment)
                    .ThenInclude(ca => ca.Subject)
                .Include(t => t.CourseAssignment)
                    .ThenInclude(ca => ca.Teacher).ThenInclude(tp => tp.User)
                .Include(t => t.PeriodSlot)
                .Where(t => t.DayOfWeek == dayOfWeek &&
                            t.PeriodSlotId == periodSlotId &&
                            t.AcademicYear == academicYear &&
                            t.Status == "Active");

            if (excludeTimetableSlotId.HasValue)
            {
                query = query.Where(t => t.Id != excludeTimetableSlotId.Value);
            }

            var conflictingSlots = await query.ToListAsync();

            var teacherConflict = conflictingSlots.FirstOrDefault(t => t.CourseAssignment.TeacherId == teacherId);
            if (teacherConflict != null)
            {
                var periodName = teacherConflict.PeriodSlot.Name;
                var className = $"{teacherConflict.CourseAssignment.Classroom.Grade} - {teacherConflict.CourseAssignment.Classroom.Section}";
                var subjectName = teacherConflict.CourseAssignment.Subject.Name;
                var teacherName = teacherConflict.CourseAssignment.Teacher.User.Name;
                
                return (true, "teacher_double_booked", $"{teacherName} is already assigned to {className} — {subjectName} during {periodName}.");
            }

            var classroomConflict = conflictingSlots.FirstOrDefault(t => t.CourseAssignment.ClassroomId == classroomId);
            if (classroomConflict != null)
            {
                var periodName = classroomConflict.PeriodSlot.Name;
                var className = $"{classroomConflict.CourseAssignment.Classroom.Grade} - {classroomConflict.CourseAssignment.Classroom.Section}";
                var subjectName = classroomConflict.CourseAssignment.Subject.Name;
                
                return (true, "classroom_double_booked", $"{className} is already booked for {subjectName} during {periodName}.");
            }

            return (false, string.Empty, string.Empty);
        }

        public async Task<(bool HasConflict, string ConflictType, string ConflictDetails)> CheckExamConflictAsync(
            Guid classroomId, Guid subjectId, Guid teacherId, DateTime examDate, TimeSpan startTime, TimeSpan endTime, string academicYear, Guid? excludeExamId = null)
        {
            var holidayCheck = await CheckHolidayOverlapAsync(examDate, academicYear);
            if (holidayCheck.IsHoliday)
            {
                return (true, "scheduled_on_holiday", $"Date is marked as a holiday: {holidayCheck.HolidayName}.");
            }

            var query = _context.ExamSchedules
                .Include(e => e.Subject)
                .Where(e => e.ClassroomId == classroomId &&
                            e.ExamDate == examDate &&
                            e.AcademicYear == academicYear &&
                            e.Status == "Active");

            if (excludeExamId.HasValue)
            {
                query = query.Where(e => e.Id != excludeExamId.Value);
            }

            var classroomExams = await query.ToListAsync();

            // Check overlap
            var overlappingExam = classroomExams.FirstOrDefault(e =>
                (startTime >= e.StartTime && startTime < e.EndTime) ||
                (endTime > e.StartTime && endTime <= e.EndTime) ||
                (startTime <= e.StartTime && endTime >= e.EndTime));

            if (overlappingExam != null)
            {
                return (true, "exam_overlap", $"Classroom already has a {overlappingExam.Subject.Name} exam from {overlappingExam.StartTime:hh\\:mm} to {overlappingExam.EndTime:hh\\:mm}.");
            }

            // Check teacher overlap (teacher might be invigilating or have another exam on the same day/time)
            var teacherQuery = _context.ExamSchedules
                .Include(e => e.Classroom)
                .Join(_context.CourseAssignments,
                      e => new { e.ClassroomId, e.SubjectId },
                      ca => new { ca.ClassroomId, ca.SubjectId },
                      (e, ca) => new { Exam = e, ca.TeacherId })
                .Where(x => x.TeacherId == teacherId &&
                            x.Exam.ExamDate == examDate &&
                            x.Exam.AcademicYear == academicYear &&
                            x.Exam.Status == "Active");
                            
            if (excludeExamId.HasValue)
            {
                teacherQuery = teacherQuery.Where(x => x.Exam.Id != excludeExamId.Value);
            }

            var teacherExams = await teacherQuery.ToListAsync();
            var teacherOverlap = teacherExams.FirstOrDefault(x =>
                (startTime >= x.Exam.StartTime && startTime < x.Exam.EndTime) ||
                (endTime > x.Exam.StartTime && endTime <= x.Exam.EndTime) ||
                (startTime <= x.Exam.StartTime && endTime >= x.Exam.EndTime));

            if (teacherOverlap != null)
            {
                return (true, "teacher_double_booked", $"Teacher already has an exam for {teacherOverlap.Exam.Classroom.Grade} - {teacherOverlap.Exam.Classroom.Section} at this time.");
            }

            return (false, string.Empty, string.Empty);
        }

        public async Task<(bool IsHoliday, string? HolidayName)> CheckHolidayOverlapAsync(DateTime date, string academicYear)
        {
            var holiday = await _context.SchoolCalendars
                .Where(h => h.AcademicYear == academicYear &&
                            h.Status == "Active" &&
                            (h.EventType == "Holiday" || h.EventType == "PublicHoliday" || h.EventType == "TermBreak") &&
                            h.StartDate <= date && h.EndDate >= date)
                .FirstOrDefaultAsync();

            if (holiday != null)
            {
                return (true, holiday.Title);
            }

            return (false, null);
        }
    }
}
