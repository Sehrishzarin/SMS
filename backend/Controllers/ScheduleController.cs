using EduManage.Api.Database;
using EduManage.Api.Models;
using EduManage.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace EduManage.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ScheduleController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IScheduleConflictService _conflictService;

        public ScheduleController(AppDbContext context, IScheduleConflictService conflictService)
        {
            _context = context;
            _conflictService = conflictService;
        }

        // ---------------------------------------------------------
        // PERIOD SLOTS
        // ---------------------------------------------------------
        [HttpGet("periods")]
        public async Task<IActionResult> GetPeriods([FromQuery] string academicYear)
        {
            var periods = await _context.PeriodSlots
                .Where(p => p.AcademicYear == academicYear && p.IsActive)
                .OrderBy(p => p.SortOrder)
                .ToListAsync();
            return Ok(periods);
        }

        public class PeriodSlotRequest
        {
            public string Name { get; set; } = string.Empty;
            public TimeSpan StartTime { get; set; }
            public TimeSpan EndTime { get; set; }
            public bool IsBreak { get; set; }
            public int SortOrder { get; set; }
            public string AcademicYear { get; set; } = string.Empty;
        }

        [HttpPost("periods")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreatePeriods([FromBody] PeriodSlotRequest[] requests)
        {
            var newPeriods = requests.Select(r => new PeriodSlot
            {
                Name = r.Name,
                StartTime = r.StartTime,
                EndTime = r.EndTime,
                IsBreak = r.IsBreak,
                SortOrder = r.SortOrder,
                AcademicYear = r.AcademicYear
            }).ToList();

            _context.PeriodSlots.AddRange(newPeriods);
            await _context.SaveChangesAsync();
            return Ok(newPeriods);
        }

        [HttpPut("periods/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdatePeriod(Guid id, [FromBody] PeriodSlotRequest request)
        {
            var period = await _context.PeriodSlots.FindAsync(id);
            if (period == null) return NotFound();

            period.Name = request.Name;
            period.StartTime = request.StartTime;
            period.EndTime = request.EndTime;
            period.IsBreak = request.IsBreak;
            period.SortOrder = request.SortOrder;

            await _context.SaveChangesAsync();
            return Ok(period);
        }

        [HttpDelete("periods/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeletePeriod(Guid id)
        {
            var period = await _context.PeriodSlots.FindAsync(id);
            if (period == null) return NotFound();

            var hasTimetable = await _context.TimetableSlots.AnyAsync(t => t.PeriodSlotId == id && t.Status == "Active");
            if (hasTimetable) return BadRequest("Cannot delete period slot because it has active timetable assignments.");

            period.IsActive = false;
            await _context.SaveChangesAsync();
            return Ok();
        }

        // ---------------------------------------------------------
        // TIMETABLE SLOTS
        // ---------------------------------------------------------
        [HttpGet("timetable")]
        public async Task<IActionResult> GetTimetable([FromQuery] Guid classroomId, [FromQuery] string academicYear)
        {
            var slots = await _context.TimetableSlots
                .Include(t => t.PeriodSlot)
                .Include(t => t.CourseAssignment).ThenInclude(ca => ca.Subject)
                .Include(t => t.CourseAssignment).ThenInclude(ca => ca.Teacher).ThenInclude(tp => tp.User)
                .Where(t => t.CourseAssignment.ClassroomId == classroomId && t.AcademicYear == academicYear && t.Status == "Active")
                .Select(t => new
                {
                    t.Id,
                    t.CourseAssignmentId,
                    t.PeriodSlotId,
                    t.DayOfWeek,
                    t.AcademicYear,
                    t.Status,
                    Period = new { t.PeriodSlot.Name, t.PeriodSlot.StartTime, t.PeriodSlot.EndTime },
                    Subject = new { t.CourseAssignment.Subject.Name },
                    Teacher = new { t.CourseAssignment.Teacher.User.Name }
                })
                .ToListAsync();

            return Ok(slots);
        }

        [HttpGet("timetable/teacher/{teacherId}")]
        public async Task<IActionResult> GetTeacherTimetable(Guid teacherId, [FromQuery] string academicYear)
        {
            var slots = await _context.TimetableSlots
                .Include(t => t.PeriodSlot)
                .Include(t => t.CourseAssignment).ThenInclude(ca => ca.Subject)
                .Include(t => t.CourseAssignment).ThenInclude(ca => ca.Classroom)
                .Where(t => t.CourseAssignment.TeacherId == teacherId && t.AcademicYear == academicYear && t.Status == "Active")
                .Select(t => new
                {
                    t.Id,
                    t.CourseAssignmentId,
                    t.PeriodSlotId,
                    t.DayOfWeek,
                    t.AcademicYear,
                    t.Status,
                    Period = new { t.PeriodSlot.Name, t.PeriodSlot.StartTime, t.PeriodSlot.EndTime },
                    Subject = new { t.CourseAssignment.Subject.Name },
                    Classroom = new { t.CourseAssignment.Classroom.Grade, t.CourseAssignment.Classroom.Section }
                })
                .ToListAsync();

            return Ok(slots);
        }

        public class TimetableSlotRequest
        {
            public Guid CourseAssignmentId { get; set; }
            public Guid PeriodSlotId { get; set; }
            public int DayOfWeek { get; set; }
            public string AcademicYear { get; set; } = string.Empty;
        }

        [HttpPost("timetable")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateTimetableSlot([FromBody] TimetableSlotRequest request)
        {
            var ca = await _context.CourseAssignments.FindAsync(request.CourseAssignmentId);
            if (ca == null) return NotFound("Course Assignment not found.");

            var conflict = await _conflictService.CheckTimetableConflictAsync(
                ca.TeacherId, ca.ClassroomId, request.PeriodSlotId, request.DayOfWeek, request.AcademicYear);
            
            if (conflict.HasConflict)
            {
                return Conflict(new { error = "schedule_conflict", type = conflict.ConflictType, details = conflict.ConflictDetails });
            }

            var newSlot = new TimetableSlot
            {
                CourseAssignmentId = request.CourseAssignmentId,
                PeriodSlotId = request.PeriodSlotId,
                DayOfWeek = request.DayOfWeek,
                AcademicYear = request.AcademicYear
            };

            _context.TimetableSlots.Add(newSlot);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetTimetable), new { classroomId = ca.ClassroomId, academicYear = request.AcademicYear }, newSlot);
        }

        public class TimetableSlotUpdateRequest
        {
            public Guid PeriodSlotId { get; set; }
            public int DayOfWeek { get; set; }
        }

        [HttpPut("timetable/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateTimetableSlot(Guid id, [FromBody] TimetableSlotUpdateRequest request)
        {
            var oldSlot = await _context.TimetableSlots
                .Include(t => t.CourseAssignment)
                .FirstOrDefaultAsync(t => t.Id == id);
            if (oldSlot == null) return NotFound();

            var conflict = await _conflictService.CheckTimetableConflictAsync(
                oldSlot.CourseAssignment.TeacherId, oldSlot.CourseAssignment.ClassroomId, request.PeriodSlotId, request.DayOfWeek, oldSlot.AcademicYear, id);
            
            if (conflict.HasConflict)
            {
                return Conflict(new { error = "schedule_conflict", type = conflict.ConflictType, details = conflict.ConflictDetails });
            }

            oldSlot.Status = "Superseded";
            oldSlot.ModifiedAt = DateTime.UtcNow;

            var newSlot = new TimetableSlot
            {
                CourseAssignmentId = oldSlot.CourseAssignmentId,
                PeriodSlotId = request.PeriodSlotId,
                DayOfWeek = request.DayOfWeek,
                AcademicYear = oldSlot.AcademicYear,
                Status = "Active"
            };

            _context.TimetableSlots.Add(newSlot);
            await _context.SaveChangesAsync();
            return Ok(newSlot);
        }

        [HttpPatch("timetable/{id}/cancel")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CancelTimetableSlot(Guid id)
        {
            var slot = await _context.TimetableSlots.FindAsync(id);
            if (slot == null) return NotFound();

            slot.Status = "Cancelled";
            slot.ModifiedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return Ok();
        }

        // ---------------------------------------------------------
        // EXAM SCHEDULE
        // ---------------------------------------------------------
        [HttpGet("exams")]
        public async Task<IActionResult> GetExams([FromQuery] Guid? classroomId, [FromQuery] Guid? teacherId, [FromQuery] string academicYear)
        {
            var query = _context.ExamSchedules
                .Include(e => e.Classroom)
                .Include(e => e.Subject)
                .Where(e => e.AcademicYear == academicYear && e.Status == "Active");

            if (classroomId.HasValue)
            {
                query = query.Where(e => e.ClassroomId == classroomId.Value);
            }
            if (teacherId.HasValue)
            {
                query = query.Where(e => _context.CourseAssignments.Any(ca => ca.ClassroomId == e.ClassroomId && ca.SubjectId == e.SubjectId && ca.TeacherId == teacherId.Value));
            }

            var exams = await query.OrderBy(e => e.ExamDate).ToListAsync();
            return Ok(exams.Select(e => new
            {
                e.Id,
                e.ClassroomId,
                Classroom = new { e.Classroom.Grade, e.Classroom.Section },
                e.SubjectId,
                Subject = new { e.Subject.Name },
                e.ExamType,
                e.ExamDate,
                e.StartTime,
                e.EndTime,
                e.RoomNumber,
                e.TotalMarks,
                e.Instructions,
                e.AcademicYear,
                e.Status
            }));
        }

        [HttpGet("exams/datesheet")]
        public async Task<IActionResult> GetDatesheet([FromQuery] string grade, [FromQuery] string academicYear)
        {
            var exams = await _context.ExamSchedules
                .Include(e => e.Classroom)
                .Include(e => e.Subject)
                .Where(e => e.Classroom.Grade == grade && e.AcademicYear == academicYear && e.Status == "Active")
                .OrderBy(e => e.ExamDate)
                .ThenBy(e => e.StartTime)
                .ToListAsync();

            return Ok(exams.Select(e => new
            {
                e.Id,
                e.ClassroomId,
                Classroom = new { e.Classroom.Grade, e.Classroom.Section },
                Subject = new { e.Subject.Name },
                e.ExamType,
                e.ExamDate,
                e.StartTime,
                e.EndTime,
                e.RoomNumber,
                e.TotalMarks,
                e.Instructions
            }));
        }

        public class ExamScheduleRequest
        {
            public Guid ClassroomId { get; set; }
            public Guid SubjectId { get; set; }
            public string ExamType { get; set; } = string.Empty;
            public DateTime ExamDate { get; set; }
            public TimeSpan StartTime { get; set; }
            public TimeSpan EndTime { get; set; }
            public string? RoomNumber { get; set; }
            public int? TotalMarks { get; set; }
            public string? Instructions { get; set; }
            public string AcademicYear { get; set; } = string.Empty;
        }

        [HttpPost("exams")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateExam([FromBody] ExamScheduleRequest request)
        {
            // Find teacher for this course
            var ca = await _context.CourseAssignments
                .FirstOrDefaultAsync(ca => ca.ClassroomId == request.ClassroomId && ca.SubjectId == request.SubjectId && ca.AcademicYear == request.AcademicYear);
            
            if (ca == null) return BadRequest("No course assignment found for this classroom and subject.");

            var conflict = await _conflictService.CheckExamConflictAsync(
                request.ClassroomId, request.SubjectId, ca.TeacherId, request.ExamDate.Date, request.StartTime, request.EndTime, request.AcademicYear);
            
            if (conflict.HasConflict)
            {
                return Conflict(new { error = "schedule_conflict", type = conflict.ConflictType, details = conflict.ConflictDetails });
            }

            var newExam = new ExamSchedule
            {
                ClassroomId = request.ClassroomId,
                SubjectId = request.SubjectId,
                ExamType = request.ExamType,
                ExamDate = request.ExamDate.Date,
                StartTime = request.StartTime,
                EndTime = request.EndTime,
                RoomNumber = request.RoomNumber,
                TotalMarks = request.TotalMarks,
                Instructions = request.Instructions,
                AcademicYear = request.AcademicYear
            };

            _context.ExamSchedules.Add(newExam);
            await _context.SaveChangesAsync();
            return Ok(newExam);
        }

        [HttpPut("exams/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateExam(Guid id, [FromBody] ExamScheduleRequest request)
        {
            var oldExam = await _context.ExamSchedules.FindAsync(id);
            if (oldExam == null) return NotFound();

            var ca = await _context.CourseAssignments
                .FirstOrDefaultAsync(ca => ca.ClassroomId == request.ClassroomId && ca.SubjectId == request.SubjectId && ca.AcademicYear == request.AcademicYear);
            if (ca == null) return BadRequest("No course assignment found for this classroom and subject.");

            var conflict = await _conflictService.CheckExamConflictAsync(
                request.ClassroomId, request.SubjectId, ca.TeacherId, request.ExamDate.Date, request.StartTime, request.EndTime, request.AcademicYear, id);
            
            if (conflict.HasConflict)
            {
                return Conflict(new { error = "schedule_conflict", type = conflict.ConflictType, details = conflict.ConflictDetails });
            }

            oldExam.ClassroomId = request.ClassroomId;
            oldExam.SubjectId = request.SubjectId;
            oldExam.ExamType = request.ExamType;
            oldExam.ExamDate = request.ExamDate.Date;
            oldExam.StartTime = request.StartTime;
            oldExam.EndTime = request.EndTime;
            oldExam.RoomNumber = request.RoomNumber;
            oldExam.TotalMarks = request.TotalMarks;
            oldExam.Instructions = request.Instructions;
            oldExam.ModifiedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(oldExam);
        }

        [HttpPatch("exams/{id}/cancel")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CancelExam(Guid id)
        {
            var exam = await _context.ExamSchedules.FindAsync(id);
            if (exam == null) return NotFound();

            exam.Status = "Cancelled";
            exam.ModifiedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return Ok();
        }

        // ---------------------------------------------------------
        // SCHOOL CALENDAR
        // ---------------------------------------------------------
        [HttpGet("calendar")]
        public async Task<IActionResult> GetCalendarEvents([FromQuery] DateTime startDate, [FromQuery] DateTime endDate, [FromQuery] string academicYear)
        {
            var result = new System.Collections.Generic.List<object>();

            // 1. Fetch holidays and events
            var holidays = await _context.SchoolCalendars
                .Where(h => h.AcademicYear == academicYear && h.Status == "Active" && 
                       ((h.StartDate >= startDate.Date && h.StartDate <= endDate.Date) || 
                        (h.EndDate >= startDate.Date && h.EndDate <= endDate.Date) ||
                        (h.StartDate <= startDate.Date && h.EndDate >= endDate.Date)))
                .ToListAsync();

            foreach (var h in holidays)
            {
                result.Add(new
                {
                    id = h.Id,
                    title = h.Title,
                    type = h.EventType, // "Holiday", "Event", etc.
                    date = h.StartDate.ToString("yyyy-MM-dd"), // FullCalendar prefers string
                    end = h.EndDate.AddDays(1).ToString("yyyy-MM-dd"), // FullCalendar exclusive end for full day
                    allDay = h.IsFullDay,
                    startTime = h.StartTime?.ToString(@"hh\:mm"),
                    endTime = h.EndTime?.ToString(@"hh\:mm"),
                    color = h.EventType.Contains("Holiday") ? "#ef4444" : "#10b981", // Red for holidays, green for events
                    extendedProps = new { h.Description, h.AffectsAll }
                });
            }

            // 2. Fetch Exams
            var exams = await _context.ExamSchedules
                .Include(e => e.Subject)
                .Include(e => e.Classroom)
                .Where(e => e.AcademicYear == academicYear && e.Status == "Active" && e.ExamDate >= startDate.Date && e.ExamDate <= endDate.Date)
                .ToListAsync();

            foreach (var e in exams)
            {
                result.Add(new
                {
                    id = e.Id,
                    title = $"{e.Subject.Name} Exam ({e.Classroom.Grade} {e.Classroom.Section})",
                    type = "exam",
                    date = e.ExamDate.ToString("yyyy-MM-dd"),
                    startTime = e.StartTime.ToString(@"hh\:mm"),
                    endTime = e.EndTime.ToString(@"hh\:mm"),
                    allDay = false,
                    color = "#f59e0b", // Amber for exams
                    extendedProps = new { e.ExamType, e.RoomNumber, e.TotalMarks, e.Instructions }
                });
            }

            return Ok(result);
        }

        public class SchoolCalendarRequest
        {
            public string Title { get; set; } = string.Empty;
            public string? Description { get; set; }
            public string EventType { get; set; } = string.Empty;
            public DateTime StartDate { get; set; }
            public DateTime EndDate { get; set; }
            public bool IsFullDay { get; set; }
            public TimeSpan? StartTime { get; set; }
            public TimeSpan? EndTime { get; set; }
            public bool AffectsAll { get; set; }
            public string[] Grades { get; set; } = Array.Empty<string>();
            public string AcademicYear { get; set; } = string.Empty;
        }

        [HttpPost("calendar/events")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateCalendarEvent([FromBody] SchoolCalendarRequest request)
        {
            var newEvent = new SchoolCalendar
            {
                Title = request.Title,
                Description = request.Description,
                EventType = request.EventType,
                StartDate = request.StartDate.Date,
                EndDate = request.EndDate.Date,
                IsFullDay = request.IsFullDay,
                StartTime = request.StartTime,
                EndTime = request.EndTime,
                AffectsAll = request.AffectsAll,
                AcademicYear = request.AcademicYear
            };

            if (!request.AffectsAll && request.Grades != null)
            {
                foreach (var grade in request.Grades)
                {
                    newEvent.Grades.Add(new SchoolCalendarGrade { Grade = grade });
                }
            }

            _context.SchoolCalendars.Add(newEvent);
            await _context.SaveChangesAsync();
            return Ok(newEvent);
        }
        
        [HttpPut("calendar/events/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateCalendarEvent(Guid id, [FromBody] SchoolCalendarRequest request)
        {
            var evt = await _context.SchoolCalendars.Include(sc => sc.Grades).FirstOrDefaultAsync(sc => sc.Id == id);
            if (evt == null) return NotFound();
            
            evt.Title = request.Title;
            evt.Description = request.Description;
            evt.EventType = request.EventType;
            evt.StartDate = request.StartDate.Date;
            evt.EndDate = request.EndDate.Date;
            evt.IsFullDay = request.IsFullDay;
            evt.StartTime = request.StartTime;
            evt.EndTime = request.EndTime;
            evt.AffectsAll = request.AffectsAll;
            
            _context.SchoolCalendarGrades.RemoveRange(evt.Grades);
            if (!request.AffectsAll && request.Grades != null)
            {
                foreach (var grade in request.Grades)
                {
                    evt.Grades.Add(new SchoolCalendarGrade { Grade = grade });
                }
            }

            await _context.SaveChangesAsync();
            return Ok(evt);
        }

        [HttpPatch("calendar/events/{id}/cancel")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CancelCalendarEvent(Guid id)
        {
            var evt = await _context.SchoolCalendars.FindAsync(id);
            if (evt == null) return NotFound();

            evt.Status = "Cancelled";
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}
