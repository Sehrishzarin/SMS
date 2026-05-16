using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EduManage.Api.Models
{
    public class StudentProfile
    {
        [Key]
        public Guid Id { get; set; }

        public Guid UserId { get; set; }

        [Required]
        [MaxLength(20)]
        public string EnrollmentId { get; set; } = string.Empty;

        [MaxLength(50)]
        public string Class { get; set; } = string.Empty;

        [MaxLength(10)]
        public string Section { get; set; } = string.Empty;

        [ForeignKey("UserId")]
        public User User { get; set; } = null!;

        // Personal Information
        public DateTime? DateOfBirth { get; set; }
        
        [MaxLength(10)]
        public string? Gender { get; set; }
        
        [MaxLength(5)]
        public string? BloodGroup { get; set; }
        
        [MaxLength(50)]
        public string? Nationality { get; set; }
        
        [MaxLength(50)]
        public string? Religion { get; set; }
        
        public string? HomeAddress { get; set; }
        
        [MaxLength(150)]
        public string? PersonalEmail { get; set; }
        
        [MaxLength(20)]
        public string? PersonalPhone { get; set; }

        // Guardian Information
        [MaxLength(100)]
        public string? GuardianName { get; set; }
        
        [MaxLength(50)]
        public string? GuardianRelation { get; set; }
        
        [MaxLength(20)]
        public string? GuardianCNIC { get; set; }
        
        [MaxLength(20)]
        public string? GuardianPhone { get; set; }
        
        [MaxLength(150)]
        public string? GuardianEmail { get; set; }
        
        [MaxLength(100)]
        public string? GuardianOccupation { get; set; }
        
        public string? GuardianAddress { get; set; }

        // Emergency Contact
        [MaxLength(100)]
        public string? EmergencyContactName { get; set; }
        
        [MaxLength(20)]
        public string? EmergencyContactPhone { get; set; }
        
        [MaxLength(50)]
        public string? EmergencyContactRelation { get; set; }

        // Health & Medical
        public bool HasAllergies { get; set; } = false;
        public string? AllergyDetails { get; set; }
        
        public bool HasChronicCondition { get; set; } = false;
        public string? MedicalConditions { get; set; }
        
        public string? CurrentMedications { get; set; }
        
        [MaxLength(100)]
        public string? DoctorName { get; set; }
        
        [MaxLength(20)]
        public string? DoctorPhone { get; set; }

        // Enrollment Metadata
        public DateTime? AdmissionDate { get; set; } = DateTime.UtcNow;
        
        [MaxLength(150)]
        public string? PreviousSchool { get; set; }
        
        [MaxLength(50)]
        public string? PreviousGrade { get; set; }
        
        public string? AdmissionRemarks { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
    }
}
