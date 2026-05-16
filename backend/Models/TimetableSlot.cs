namespace EduManage.Api.Models
{
    public class TimetableSlot
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid CourseAssignmentId { get; set; }
        public CourseAssignment CourseAssignment { get; set; } = null!;
        public Guid PeriodSlotId { get; set; }
        public PeriodSlot PeriodSlot { get; set; } = null!;
        
        // 1=Monday through 6=Saturday
        public int DayOfWeek { get; set; }
        public string AcademicYear { get; set; } = string.Empty;
        
        // Active | Cancelled | Superseded
        public string Status { get; set; } = "Active";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? ModifiedAt { get; set; }
        public Guid? ModifiedBy { get; set; }
        public User? Modifier { get; set; }
    }
}
