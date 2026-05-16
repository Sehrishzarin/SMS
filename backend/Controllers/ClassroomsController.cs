using EduManage.Api.Database;
using EduManage.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EduManage.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class ClassroomsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ClassroomsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetClassrooms([FromQuery] string? year, [FromQuery] string? grade, [FromQuery] bool active = true)
        {
            var query = _context.Classrooms.AsQueryable();

            if (active) query = query.Where(c => c.IsActive);
            if (!string.IsNullOrEmpty(year)) query = query.Where(c => c.AcademicYear == year);
            if (!string.IsNullOrEmpty(grade)) query = query.Where(c => c.Grade == grade);

            var classrooms = await query.Select(c => new
            {
                c.Id,
                c.Name,
                c.Grade,
                c.Section,
                c.AcademicYear,
                c.RoomNumber,
                c.Capacity,
                c.IsActive,
                StudentCount = _context.ClassroomEnrollments.Count(ce => ce.ClassroomId == c.Id && ce.AcademicYear == c.AcademicYear)
            }).ToListAsync();

            return Ok(classrooms);
        }

        [HttpPost]
        public async Task<IActionResult> CreateClassroom([FromBody] CreateClassroomRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var classroom = new Classroom
            {
                Grade = request.Grade,
                Section = request.Section,
                Name = $"{request.Grade} - Section {request.Section}",
                AcademicYear = request.AcademicYear,
                RoomNumber = request.RoomNumber,
                Capacity = request.Capacity
            };

            _context.Classrooms.Add(classroom);
            await _context.SaveChangesAsync();

            return Ok(classroom);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateClassroom(Guid id, [FromBody] UpdateClassroomRequest request)
        {
            var classroom = await _context.Classrooms.FindAsync(id);
            if (classroom == null) return NotFound();

            classroom.Name = request.Name;
            classroom.RoomNumber = request.RoomNumber;
            classroom.Capacity = request.Capacity;

            await _context.SaveChangesAsync();
            return Ok(classroom);
        }

        [HttpPatch("{id}/deactivate")]
        public async Task<IActionResult> DeactivateClassroom(Guid id)
        {
            var classroom = await _context.Classrooms.FindAsync(id);
            if (classroom == null) return NotFound();

            classroom.IsActive = false;
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        [HttpGet("{id}/students")]
        public async Task<IActionResult> GetEnrolledStudents(Guid id)
        {
            var enrollments = await _context.ClassroomEnrollments
                .Include(ce => ce.Student)
                .ThenInclude(sp => sp.User)
                .Where(ce => ce.ClassroomId == id)
                .Select(ce => new
                {
                    ce.Id, // enrollment record id
                    StudentId = ce.StudentId,
                    enrollmentId = ce.Student.EnrollmentId,
                    name = ce.Student.User.Name,
                    section = ce.Student.Section,
                    status = ce.Status
                })
                .ToListAsync();

            return Ok(enrollments);
        }

        [HttpPost("{id}/enroll")]
        public async Task<IActionResult> EnrollStudent(Guid id, [FromBody] EnrollStudentRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            // Check if student already enrolled in any class for this year
            if (await _context.ClassroomEnrollments.AnyAsync(ce => ce.StudentId == request.StudentId && ce.AcademicYear == request.AcademicYear))
            {
                return BadRequest(new { message = "Student is already enrolled in a classroom for this academic year." });
            }

            var enrollment = new ClassroomEnrollment
            {
                ClassroomId = id,
                StudentId = request.StudentId,
                AcademicYear = request.AcademicYear,
                Status = "Active"
            };

            _context.ClassroomEnrollments.Add(enrollment);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, enrollment });
        }

        [HttpPatch("enrollments/{enrollmentId}/status")]
        public async Task<IActionResult> UpdateEnrollmentStatus(Guid enrollmentId, [FromBody] UpdateEnrollmentStatusRequest request)
        {
            var enrollment = await _context.ClassroomEnrollments.FindAsync(enrollmentId);
            if (enrollment == null) return NotFound();

            enrollment.Status = request.Status;
            await _context.SaveChangesAsync();

            return Ok(enrollment);
        }

        [HttpGet("{id}/subjects")]
        public async Task<IActionResult> GetAssignedSubjects(Guid id)
        {
            var assignments = await _context.CourseAssignments
                .Include(ca => ca.Subject)
                .Include(ca => ca.Teacher)
                .ThenInclude(tp => tp.User)
                .Where(ca => ca.ClassroomId == id)
                .Select(ca => new
                {
                    ca.Id,
                    subjectName = ca.Subject.Name,
                    subjectCode = ca.Subject.Code,
                    teacherName = ca.Teacher.User.Name,
                    academicYear = ca.AcademicYear
                })
                .ToListAsync();

            return Ok(assignments);
        }

        [HttpGet("debug/dump")]
        [AllowAnonymous]
        public async Task<IActionResult> DumpData()
        {
            var classrooms = await _context.Classrooms.ToListAsync();
            var enrollments = await _context.ClassroomEnrollments.ToListAsync();
            var profiles = await _context.StudentProfiles.ToListAsync();
            return Ok(new { classrooms, enrollments, profiles });
        }
    }
}
