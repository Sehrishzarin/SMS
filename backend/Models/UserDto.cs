using System.ComponentModel.DataAnnotations;

namespace EduManage.Api.Models
{
    public class CreateTeacherRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [RegularExpression(@"^\d{5}-\d{7}-\d{1}$", ErrorMessage = "CNIC must match format XXXXX-XXXXXXX-X")]
        public string CNIC { get; set; } = string.Empty;

        [Required]
        public string Department { get; set; } = string.Empty;

        public bool IsHomeroom { get; set; }

        public decimal? MonthlySalary { get; set; }
        public DateTime? JoiningDate { get; set; }
        public string? Qualification { get; set; }
        public string? SubjectSpeciality { get; set; }
    }

    public class UpdateTeacherRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Department { get; set; } = string.Empty;

        public bool IsHomeroom { get; set; }
        public decimal? MonthlySalary { get; set; }
        public DateTime? JoiningDate { get; set; }
        public string? Qualification { get; set; }
        public string? SubjectSpeciality { get; set; }
    }

    public class CreateStudentRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [RegularExpression(@"^\d{5}-\d{7}-\d{1}$", ErrorMessage = "CNIC must match format XXXXX-XXXXXXX-X")]
        public string CNIC { get; set; } = string.Empty;

        [Required]
        public string Class { get; set; } = string.Empty;

        [Required]
        public string Section { get; set; } = string.Empty;

        // Personal
        public DateTime? DateOfBirth { get; set; }
        public string? Gender { get; set; }
        public string? BloodGroup { get; set; }
        public string? Nationality { get; set; }
        public string? Religion { get; set; }
        public string? HomeAddress { get; set; }
        public string? PersonalEmail { get; set; }
        public string? PersonalPhone { get; set; }

        // Guardian
        [Required]
        public string GuardianName { get; set; } = string.Empty;
        [Required]
        public string GuardianRelation { get; set; } = string.Empty;
        public string? GuardianCNIC { get; set; }
        [Required]
        public string GuardianPhone { get; set; } = string.Empty;
        public string? GuardianEmail { get; set; }
        public string? GuardianOccupation { get; set; }
        public string? GuardianAddress { get; set; }

        // Emergency
        public string? EmergencyContactName { get; set; }
        public string? EmergencyContactPhone { get; set; }
        public string? EmergencyContactRelation { get; set; }

        // Health
        public bool HasAllergies { get; set; }
        public string? AllergyDetails { get; set; }
        public bool HasChronicCondition { get; set; }
        public string? MedicalConditions { get; set; }
        public string? CurrentMedications { get; set; }
        public string? DoctorName { get; set; }
        public string? DoctorPhone { get; set; }

        // Metadata
        public DateTime? AdmissionDate { get; set; }
        public string? PreviousSchool { get; set; }
        public string? PreviousGrade { get; set; }
        public string? AdmissionRemarks { get; set; }
    }

    public class UpdateStudentRequest
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Class { get; set; } = string.Empty;

        [Required]
        public string Section { get; set; } = string.Empty;

        // Personal
        public DateTime? DateOfBirth { get; set; }
        public string? Gender { get; set; }
        public string? BloodGroup { get; set; }
        public string? Nationality { get; set; }
        public string? Religion { get; set; }
        public string? HomeAddress { get; set; }
        public string? PersonalEmail { get; set; }
        public string? PersonalPhone { get; set; }

        // Guardian
        public string? GuardianName { get; set; }
        public string? GuardianRelation { get; set; }
        public string? GuardianCNIC { get; set; }
        public string? GuardianPhone { get; set; }
        public string? GuardianEmail { get; set; }
        public string? GuardianOccupation { get; set; }
        public string? GuardianAddress { get; set; }

        // Emergency
        public string? EmergencyContactName { get; set; }
        public string? EmergencyContactPhone { get; set; }
        public string? EmergencyContactRelation { get; set; }

        // Health
        public bool HasAllergies { get; set; }
        public string? AllergyDetails { get; set; }
        public bool HasChronicCondition { get; set; }
        public string? MedicalConditions { get; set; }
        public string? CurrentMedications { get; set; }
        public string? DoctorName { get; set; }
        public string? DoctorPhone { get; set; }

        // Metadata
        public DateTime? AdmissionDate { get; set; }
        public string? PreviousSchool { get; set; }
        public string? PreviousGrade { get; set; }
        public string? AdmissionRemarks { get; set; }
    }
}
