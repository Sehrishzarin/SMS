namespace EduManage.Api.Models
{
    public class SchoolCalendarGrade
    {
        public Guid CalendarEventId { get; set; }
        public SchoolCalendar CalendarEvent { get; set; } = null!;
        public string Grade { get; set; } = string.Empty;
    }
}
