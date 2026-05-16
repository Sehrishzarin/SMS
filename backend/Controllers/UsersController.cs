using EduManage.Api.Database;
using EduManage.Api.Models;
using EduManage.Api.Utils;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EduManage.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // --- TEACHERS ---

        [HttpGet("teachers")]
        public async Task<IActionResult> GetTeachers([FromQuery] bool includeInactive = false)
        {
            var query = _context.Users
                .Include(u => u.TeacherProfile)
                .Where(u => u.Role == "Teacher");

            if (!includeInactive)
            {
                query = query.Where(u => u.IsActive);
            }

            var teachers = await query.Select(u => new
            {
                userId = u.Id,
                teacherId = u.TeacherProfile!.Id,
                serialId = u.TeacherProfile.SerialId,
                name = u.Name,
                cnic = MaskCnic(EncryptionUtility.Decrypt(u.CNIC)),
                department = u.TeacherProfile.Department,
                isHomeroom = u.TeacherProfile.IsHomeroom,
                monthlySalary = u.TeacherProfile.MonthlySalary,
                joiningDate = u.TeacherProfile.JoiningDate,
                qualification = u.TeacherProfile.Qualification,
                subjectSpeciality = u.TeacherProfile.SubjectSpeciality,
                isActive = u.IsActive,
                createdAt = u.CreatedAt
            }).ToListAsync();

            return Ok(teachers);
        }

        [HttpGet("teachers/{id}")]
        public async Task<IActionResult> GetTeacher(Guid id)
        {
            var user = await _context.Users
                .Include(u => u.TeacherProfile)
                .FirstOrDefaultAsync(u => u.Id == id && u.Role == "Teacher");

            if (user == null) return NotFound();

            return Ok(new
            {
                userId = user.Id,
                teacherId = user.TeacherProfile!.Id,
                serialId = user.TeacherProfile.SerialId,
                name = user.Name,
                cnic = EncryptionUtility.Decrypt(user.CNIC),
                department = user.TeacherProfile.Department,
                isHomeroom = user.TeacherProfile.IsHomeroom,
                monthlySalary = user.TeacherProfile.MonthlySalary,
                joiningDate = user.TeacherProfile.JoiningDate,
                qualification = user.TeacherProfile.Qualification,
                subjectSpeciality = user.TeacherProfile.SubjectSpeciality,
                isActive = user.IsActive,
                createdAt = user.CreatedAt
            });
        }

        [HttpPost("teachers")]
        public async Task<IActionResult> CreateTeacher([FromBody] CreateTeacherRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var encryptedCnic = EncryptionUtility.Encrypt(request.CNIC);
            if (await _context.Users.AnyAsync(u => u.CNIC == encryptedCnic))
            {
                return BadRequest(new { message = "A user with this CNIC already exists." });
            }

            // Generate SerialId
            var count = await _context.TeacherProfiles.CountAsync();
            var serialId = $"TCH-{(count + 1).ToString("D5")}";

            var user = new User
            {
                Id = Guid.NewGuid(),
                Name = request.Name,
                CNIC = encryptedCnic,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(serialId),
                Role = "Teacher",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var profile = new TeacherProfile
            {
                Id = Guid.NewGuid(),
                UserId = user.Id,
                SerialId = serialId,
                Department = request.Department,
                IsHomeroom = request.IsHomeroom,
                MonthlySalary = request.MonthlySalary,
                JoiningDate = request.JoiningDate ?? DateTime.UtcNow,
                Qualification = request.Qualification,
                SubjectSpeciality = request.SubjectSpeciality
            };

            _context.Users.Add(user);
            _context.TeacherProfiles.Add(profile);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                userId = user.Id,
                serialId = serialId,
                name = user.Name,
                defaultPassword = serialId
            });
        }

        [HttpPut("teachers/{id}")]
        public async Task<IActionResult> UpdateTeacher(Guid id, [FromBody] UpdateTeacherRequest request)
        {
            var user = await _context.Users
                .Include(u => u.TeacherProfile)
                .FirstOrDefaultAsync(u => u.Id == id && u.Role == "Teacher");

            if (user == null) return NotFound();

            user.Name = request.Name;
            user.TeacherProfile!.Department = request.Department;
            user.TeacherProfile.IsHomeroom = request.IsHomeroom;
            user.TeacherProfile.MonthlySalary = request.MonthlySalary;
            user.TeacherProfile.JoiningDate = request.JoiningDate;
            user.TeacherProfile.Qualification = request.Qualification;
            user.TeacherProfile.SubjectSpeciality = request.SubjectSpeciality;

            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        [HttpPatch("teachers/{id}/deactivate")]
        public async Task<IActionResult> DeactivateTeacher(Guid id)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == id && u.Role == "Teacher");
            if (user == null) return NotFound();

            user.IsActive = false;
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        // --- STUDENTS ---

        [HttpGet("students")]
        public async Task<IActionResult> GetStudents([FromQuery] bool includeInactive = false)
        {
            var query = _context.Users
                .Include(u => u.StudentProfile)
                .Where(u => u.Role == "Student");

            if (!includeInactive)
            {
                query = query.Where(u => u.IsActive);
            }

            var students = await query.Select(u => new
            {
                userId = u.Id,
                enrollmentId = u.StudentProfile!.EnrollmentId,
                name = u.Name,
                cnic = MaskCnic(EncryptionUtility.Decrypt(u.CNIC)),
                @class = u.StudentProfile.Class,
                section = u.StudentProfile.Section,
                isActive = u.IsActive,
                createdAt = u.CreatedAt
            }).ToListAsync();

            return Ok(students);
        }

        [HttpGet("students/{id}")]
        public async Task<IActionResult> GetStudent(Guid id)
        {
            var user = await _context.Users
                .Include(u => u.StudentProfile)
                .FirstOrDefaultAsync(u => u.Id == id && u.Role == "Student");

            if (user == null) return NotFound();

            var p = user.StudentProfile!;
            return Ok(new
            {
                userId = user.Id,
                enrollmentId = p.EnrollmentId,
                name = user.Name,
                cnic = EncryptionUtility.Decrypt(user.CNIC),
                @class = p.Class,
                section = p.Section,
                
                // Personal
                dateOfBirth = p.DateOfBirth,
                gender = p.Gender,
                bloodGroup = p.BloodGroup,
                nationality = p.Nationality,
                religion = p.Religion,
                homeAddress = p.HomeAddress,
                personalEmail = p.PersonalEmail,
                personalPhone = p.PersonalPhone,

                // Guardian
                guardianName = p.GuardianName,
                guardianRelation = p.GuardianRelation,
                guardianCNIC = p.GuardianCNIC,
                guardianPhone = p.GuardianPhone,
                guardianEmail = p.GuardianEmail,
                guardianOccupation = p.GuardianOccupation,
                guardianAddress = p.GuardianAddress,

                // Emergency
                emergencyContactName = p.EmergencyContactName,
                emergencyContactPhone = p.EmergencyContactPhone,
                emergencyContactRelation = p.EmergencyContactRelation,

                // Health
                hasAllergies = p.HasAllergies,
                allergyDetails = p.AllergyDetails,
                hasChronicCondition = p.HasChronicCondition,
                medicalConditions = p.MedicalConditions,
                currentMedications = p.CurrentMedications,
                doctorName = p.DoctorName,
                doctorPhone = p.DoctorPhone,

                // Metadata
                admissionDate = p.AdmissionDate,
                previousSchool = p.PreviousSchool,
                previousGrade = p.PreviousGrade,
                admissionRemarks = p.AdmissionRemarks,

                isActive = user.IsActive,
                createdAt = user.CreatedAt
            });
        }

        [HttpPost("students")]
        public async Task<IActionResult> CreateStudent([FromBody] CreateStudentRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var encryptedCnic = EncryptionUtility.Encrypt(request.CNIC);
            if (await _context.Users.AnyAsync(u => u.CNIC == encryptedCnic))
            {
                return BadRequest(new { message = "A user with this CNIC already exists." });
            }

            // Generate EnrollmentId
            var count = await _context.StudentProfiles.CountAsync();
            var enrollmentId = $"STU-{(count + 1).ToString("D5")}";

            var user = new User
            {
                Id = Guid.NewGuid(),
                Name = request.Name,
                CNIC = encryptedCnic,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(enrollmentId),
                Role = "Student",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var profile = new StudentProfile
            {
                Id = Guid.NewGuid(),
                UserId = user.Id,
                EnrollmentId = enrollmentId,
                Class = request.Class,
                Section = request.Section,
                
                DateOfBirth = request.DateOfBirth,
                Gender = request.Gender,
                BloodGroup = request.BloodGroup,
                Nationality = request.Nationality ?? "Pakistani",
                Religion = request.Religion,
                HomeAddress = request.HomeAddress,
                PersonalEmail = request.PersonalEmail,
                PersonalPhone = request.PersonalPhone,

                GuardianName = request.GuardianName,
                GuardianRelation = request.GuardianRelation,
                GuardianCNIC = request.GuardianCNIC,
                GuardianPhone = request.GuardianPhone,
                GuardianEmail = request.GuardianEmail,
                GuardianOccupation = request.GuardianOccupation,
                GuardianAddress = request.GuardianAddress,

                EmergencyContactName = request.EmergencyContactName,
                EmergencyContactPhone = request.EmergencyContactPhone,
                EmergencyContactRelation = request.EmergencyContactRelation,

                HasAllergies = request.HasAllergies,
                AllergyDetails = request.AllergyDetails,
                HasChronicCondition = request.HasChronicCondition,
                MedicalConditions = request.MedicalConditions,
                CurrentMedications = request.CurrentMedications,
                DoctorName = request.DoctorName,
                DoctorPhone = request.DoctorPhone,

                AdmissionDate = request.AdmissionDate ?? DateTime.UtcNow,
                PreviousSchool = request.PreviousSchool,
                PreviousGrade = request.PreviousGrade,
                AdmissionRemarks = request.AdmissionRemarks
            };

            _context.Users.Add(user);
            _context.StudentProfiles.Add(profile);

            // Auto-enrollment logic
            var currentYear = DateTime.UtcNow.Year.ToString();
            var classroom = await _context.Classrooms
                .FirstOrDefaultAsync(c => c.Grade == request.Class && c.Section == request.Section && c.IsActive && c.AcademicYear == currentYear);

            if (classroom != null)
            {
                var enrollment = new ClassroomEnrollment
                {
                    Id = Guid.NewGuid(),
                    ClassroomId = classroom.Id,
                    StudentId = profile.Id,
                    AcademicYear = currentYear,
                    EnrolledAt = DateTime.UtcNow,
                    Status = "Active"
                };
                _context.ClassroomEnrollments.Add(enrollment);
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                userId = user.Id,
                enrollmentId = enrollmentId,
                name = user.Name,
                defaultPassword = enrollmentId
            });
        }

        [HttpPut("students/{id}")]
        public async Task<IActionResult> UpdateStudent(Guid id, [FromBody] UpdateStudentRequest request)
        {
            var user = await _context.Users
                .Include(u => u.StudentProfile)
                .FirstOrDefaultAsync(u => u.Id == id && u.Role == "Student");

            if (user == null) return NotFound();

            user.Name = request.Name;
            var p = user.StudentProfile!;
            p.Class = request.Class;
            p.Section = request.Section;
            
            // Ensure enrollment exists for the current class/section and year
            var currentYear = DateTime.UtcNow.Year.ToString();
            var classroom = await _context.Classrooms
                .FirstOrDefaultAsync(c => c.Grade == request.Class && c.Section == request.Section && c.IsActive && c.AcademicYear == currentYear);

            if (classroom != null)
            {
                var existing = await _context.ClassroomEnrollments
                    .AnyAsync(ce => ce.StudentId == p.Id && ce.ClassroomId == classroom.Id && ce.AcademicYear == currentYear);

                if (!existing)
                {
                    _context.ClassroomEnrollments.Add(new ClassroomEnrollment
                    {
                        Id = Guid.NewGuid(),
                        ClassroomId = classroom.Id,
                        StudentId = p.Id,
                        AcademicYear = currentYear,
                        EnrolledAt = DateTime.UtcNow,
                        Status = "Active"
                    });
                }
            }

            p.DateOfBirth = request.DateOfBirth;
            p.Gender = request.Gender;
            p.BloodGroup = request.BloodGroup;
            p.Nationality = request.Nationality;
            p.Religion = request.Religion;
            p.HomeAddress = request.HomeAddress;
            p.PersonalEmail = request.PersonalEmail;
            p.PersonalPhone = request.PersonalPhone;

            p.GuardianName = request.GuardianName;
            p.GuardianRelation = request.GuardianRelation;
            p.GuardianCNIC = request.GuardianCNIC;
            p.GuardianPhone = request.GuardianPhone;
            p.GuardianEmail = request.GuardianEmail;
            p.GuardianOccupation = request.GuardianOccupation;
            p.GuardianAddress = request.GuardianAddress;

            p.EmergencyContactName = request.EmergencyContactName;
            p.EmergencyContactPhone = request.EmergencyContactPhone;
            p.EmergencyContactRelation = request.EmergencyContactRelation;

            p.HasAllergies = request.HasAllergies;
            p.AllergyDetails = request.AllergyDetails;
            p.HasChronicCondition = request.HasChronicCondition;
            p.MedicalConditions = request.MedicalConditions;
            p.CurrentMedications = request.CurrentMedications;
            p.DoctorName = request.DoctorName;
            p.DoctorPhone = request.DoctorPhone;

            p.AdmissionDate = request.AdmissionDate;
            p.PreviousSchool = request.PreviousSchool;
            p.PreviousGrade = request.PreviousGrade;
            p.AdmissionRemarks = request.AdmissionRemarks;
            
            p.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        [HttpPatch("students/{id}/deactivate")]
        public async Task<IActionResult> DeactivateStudent(Guid id)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == id && u.Role == "Student");
            if (user == null) return NotFound();

            user.IsActive = false;
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        private static string MaskCnic(string cnic)
        {
            if (string.IsNullOrEmpty(cnic) || cnic.Length < 15) return cnic;
            // E.g., 42101-1234567-1 -> XXXXX-XXX4567-X
            return $"XXXXX-XXX{cnic.Substring(9, 4)}-X";
        }
    }
}
