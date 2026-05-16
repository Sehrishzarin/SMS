using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EduManage.Api.Models
{
    public class TeacherProfile
    {
        [Key]
        public Guid Id { get; set; }

        public Guid UserId { get; set; }

        [Required]
        [MaxLength(20)]
        public string SerialId { get; set; } = string.Empty;

        [MaxLength(100)]
        public string Department { get; set; } = string.Empty;

        public bool IsHomeroom { get; set; } = false;

        [ForeignKey("UserId")]
        public User User { get; set; } = null!;

        public decimal? MonthlySalary { get; set; }
        
        public DateTime? JoiningDate { get; set; }
        
        [MaxLength(100)]
        public string? Qualification { get; set; }
        
        [MaxLength(100)]
        public string? SubjectSpeciality { get; set; }
    }
}
