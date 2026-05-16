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
    public class SubjectsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SubjectsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetSubjects([FromQuery] string? grade)
        {
            var query = _context.Subjects.Where(s => s.IsActive);

            if (!string.IsNullOrWhiteSpace(grade))
            {
                query = query.Where(s => s.Grade == grade);
            }

            var subjects = await query.OrderBy(s => s.Name).ToListAsync();
            return Ok(subjects);
        }

        [HttpPost]
        public async Task<IActionResult> CreateSubject([FromBody] CreateSubjectRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            if (await _context.Subjects.AnyAsync(s => s.Code == request.Code && s.Grade == request.Grade))
            {
                return BadRequest(new { message = "A subject with this code already exists for this grade." });
            }

            var subject = new Subject
            {
                Name = request.Name,
                Code = request.Code,
                Grade = request.Grade,
                Description = request.Description
            };

            _context.Subjects.Add(subject);
            await _context.SaveChangesAsync();
            return Ok(subject);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateSubject(Guid id, [FromBody] UpdateSubjectRequest request)
        {
            var subject = await _context.Subjects.FindAsync(id);
            if (subject == null) return NotFound();

            subject.Name = request.Name;
            subject.Code = request.Code;
            subject.Grade = request.Grade;
            subject.Description = request.Description;

            await _context.SaveChangesAsync();
            return Ok(subject);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSubject(Guid id)
        {
            var subject = await _context.Subjects.FindAsync(id);
            if (subject == null) return NotFound();

            // Check if subject is used in any course assignments
            var inUse = await _context.CourseAssignments.AnyAsync(ca => ca.SubjectId == id);
            if (inUse)
            {
                return BadRequest(new { message = "Cannot delete subject — it is assigned to one or more classrooms. Remove the assignments first." });
            }

            subject.IsActive = false;
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }
    }
}
