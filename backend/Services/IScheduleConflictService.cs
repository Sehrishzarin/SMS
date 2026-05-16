using System;
using System.Threading.Tasks;

namespace EduManage.Api.Services
{
    public interface IScheduleConflictService
    {
        Task<(bool HasConflict, string ConflictType, string ConflictDetails)> CheckTimetableConflictAsync(
            Guid teacherId, Guid classroomId, Guid periodSlotId, int dayOfWeek, string academicYear, Guid? excludeTimetableSlotId = null);

        Task<(bool HasConflict, string ConflictType, string ConflictDetails)> CheckExamConflictAsync(
            Guid classroomId, Guid subjectId, Guid teacherId, DateTime examDate, TimeSpan startTime, TimeSpan endTime, string academicYear, Guid? excludeExamId = null);

        Task<(bool IsHoliday, string? HolidayName)> CheckHolidayOverlapAsync(
            DateTime date, string academicYear);
    }
}
