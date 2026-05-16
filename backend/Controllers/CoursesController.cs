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
    public class CoursesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CoursesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("assignments")]
        public async Task<IActionResult> GetAssignments([FromQuery] Guid? classroomId)
        {
            var query = _context.CourseAssignments
                .Include(ca => ca.Classroom)
                .Include(ca => ca.Subject)
                .Include(ca => ca.Teacher)
                .ThenInclude(tp => tp.User)
                .AsQueryable();

            if (classroomId.HasValue)
            {
                query = query.Where(ca => ca.ClassroomId == classroomId.Value);
            }

            var assignments = await query.Select(ca => new
            {
                ca.Id,
                classroomName = ca.Classroom.Name,
                subjectName = ca.Subject.Name,
                teacherName = ca.Teacher.User.Name,
                teacherSerialId = ca.Teacher.SerialId,
                ca.AcademicYear
            }).ToListAsync();

            return Ok(assignments);
        }

        [HttpPost("assignments")]
        public async Task<IActionResult> CreateAssignment([FromBody] CreateCourseAssignmentRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            // Validation: reject if ClassroomId+SubjectId+AcademicYear already assigned
            if (await _context.CourseAssignments.AnyAsync(ca => 
                ca.ClassroomId == request.ClassroomId && 
                ca.SubjectId == request.SubjectId && 
                ca.AcademicYear == request.AcademicYear))
            {
                return BadRequest(new { message = "This subject is already assigned to a teacher in this classroom for the specified academic year." });
            }

            var assignment = new CourseAssignment
            {
                ClassroomId = request.ClassroomId,
                SubjectId = request.SubjectId,
                TeacherId = request.TeacherId,
                AcademicYear = request.AcademicYear
            };

            _context.CourseAssignments.Add(assignment);
            await _context.SaveChangesAsync();

            // Fetch names for response
            var teacher = await _context.TeacherProfiles.Include(tp => tp.User).FirstAsync(tp => tp.Id == request.TeacherId);
            var subject = await _context.Subjects.FirstAsync(s => s.Id == request.SubjectId);

            return Ok(new
            {
                assignment.Id,
                subjectName = subject.Name,
                teacherName = teacher.User.Name,
                assignment.AcademicYear
            });
        }

        [HttpDelete("assignments/{id}")]
        public async Task<IActionResult> RemoveAssignment(Guid id)
        {
            var assignment = await _context.CourseAssignments.FindAsync(id);
            if (assignment == null) return NotFound();

            _context.CourseAssignments.Remove(assignment);
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }
    }
}
