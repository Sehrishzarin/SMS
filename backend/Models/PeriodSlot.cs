namespace EduManage.Api.Models
{
    public class PeriodSlot
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Name { get; set; } = string.Empty; // "Period 1", "Break"
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public bool IsBreak { get; set; } = false;
        public int SortOrder { get; set; }
        public string AcademicYear { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;

        public ICollection<TimetableSlot> TimetableSlots { get; set; } = new List<TimetableSlot>();
    }
}
