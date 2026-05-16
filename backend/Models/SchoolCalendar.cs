namespace EduManage.Api.Models
{
    public class SchoolCalendar
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string EventType { get; set; } = string.Empty; // Holiday, PublicHoliday, Event, ParentTeacherMeeting, etc.
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsFullDay { get; set; } = true;
        public TimeSpan? StartTime { get; set; }
        public TimeSpan? EndTime { get; set; }
        public bool AffectsAll { get; set; } = true;
        public string AcademicYear { get; set; } = string.Empty;
        
        public Guid? CreatedBy { get; set; }
        public User? Creator { get; set; }
        
        public string Status { get; set; } = "Active";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<SchoolCalendarGrade> Grades { get; set; } = new List<SchoolCalendarGrade>();
    }
}
