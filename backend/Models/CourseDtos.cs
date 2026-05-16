using System.ComponentModel.DataAnnotations;

namespace EduManage.Api.Models
{
    public class CreateClassroomRequest
    {
        [Required]
        public string Grade { get; set; } = string.Empty;
        
        [Required]
        public string Section { get; set; } = string.Empty;
        
        [Required]
        public string AcademicYear { get; set; } = string.Empty;
        
        public string? RoomNumber { get; set; }
        public int? Capacity { get; set; }
    }

    public class UpdateClassroomRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;
        public string? RoomNumber { get; set; }
        public int? Capacity { get; set; }
    }

    public class CreateSubjectRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;
        
        public string? Code { get; set; }

        [Required]
        public string Grade { get; set; } = string.Empty;

        public string? Description { get; set; }
    }

    public class UpdateSubjectRequest : CreateSubjectRequest
    {
    }

    public class CreateCourseAssignmentRequest
    {
        [Required]
        public Guid ClassroomId { get; set; }
        
        [Required]
        public Guid SubjectId { get; set; }
        
        [Required]
        public Guid TeacherId { get; set; }
        
        [Required]
        public string AcademicYear { get; set; } = string.Empty;
    }

    public class EnrollStudentRequest
    {
        [Required]
        public Guid StudentId { get; set; }
        
        [Required]
        public string AcademicYear { get; set; } = string.Empty;
    }

    public class UpdateEnrollmentStatusRequest
    {
        [Required]
        public string Status { get; set; } = string.Empty; // Active, Transferred, Withdrawn
    }
}
