namespace EduManage.Api.Models
{
    public class ExamSchedule
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public Guid ClassroomId { get; set; }
        public Classroom Classroom { get; set; } = null!;
        public Guid SubjectId { get; set; }
        public Subject Subject { get; set; } = null!;
        
        public string ExamType { get; set; } = string.Empty; // Mid-Term, Final, Unit Test, Mock
        public DateTime ExamDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public string? RoomNumber { get; set; }
        public int? TotalMarks { get; set; }
        public string? Instructions { get; set; }
        
        public string AcademicYear { get; set; } = string.Empty;
        public string Status { get; set; } = "Active";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? ModifiedAt { get; set; }
        public Guid? ModifiedBy { get; set; }
        public User? Modifier { get; set; }
    }
}
