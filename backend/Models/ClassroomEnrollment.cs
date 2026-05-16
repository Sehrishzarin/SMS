using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EduManage.Api.Models
{
    public class ClassroomEnrollment
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        public Guid ClassroomId { get; set; }

        [Required]
        public Guid StudentId { get; set; }

        [Required]
        [MaxLength(20)]
        public string AcademicYear { get; set; } = string.Empty;

        public DateTime EnrolledAt { get; set; } = DateTime.UtcNow;

        [MaxLength(20)]
        public string Status { get; set; } = "Active";

        [ForeignKey("ClassroomId")]
        public Classroom Classroom { get; set; } = null!;

        [ForeignKey("StudentId")]
        public StudentProfile Student { get; set; } = null!;
    }
}
