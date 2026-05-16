using EduManage.Api.Models;
using EduManage.Api.Utils;
using Microsoft.EntityFrameworkCore;

namespace EduManage.Api.Database
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; } = null!;
        public DbSet<StudentProfile> StudentProfiles { get; set; } = null!;
        public DbSet<TeacherProfile> TeacherProfiles { get; set; } = null!;
        public DbSet<Classroom> Classrooms { get; set; } = null!;
        public DbSet<Subject> Subjects { get; set; } = null!;
        public DbSet<CourseAssignment> CourseAssignments { get; set; } = null!;
        public DbSet<ClassroomEnrollment> ClassroomEnrollments { get; set; } = null!;

        // Scheduling Phase 4
        public DbSet<PeriodSlot> PeriodSlots { get; set; } = null!;
        public DbSet<TimetableSlot> TimetableSlots { get; set; } = null!;
        public DbSet<ExamSchedule> ExamSchedules { get; set; } = null!;
        public DbSet<SchoolCalendar> SchoolCalendars { get; set; } = null!;
        public DbSet<SchoolCalendarGrade> SchoolCalendarGrades { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.CNIC)
                .IsUnique();

            modelBuilder.Entity<StudentProfile>()
                .HasIndex(sp => sp.EnrollmentId)
                .IsUnique();

            modelBuilder.Entity<TeacherProfile>()
                .HasIndex(tp => tp.SerialId)
                .IsUnique();

            modelBuilder.Entity<Subject>()
                .HasIndex(s => new { s.Code, s.Grade })
                .IsUnique();

            modelBuilder.Entity<CourseAssignment>()
                .HasIndex(ca => new { ca.ClassroomId, ca.SubjectId, ca.AcademicYear })
                .IsUnique();

            modelBuilder.Entity<ClassroomEnrollment>()
                .HasIndex(ce => new { ce.StudentId, ce.AcademicYear })
                .IsUnique();

            modelBuilder.Entity<TimetableSlot>()
                .HasIndex(t => new { t.CourseAssignmentId, t.PeriodSlotId, t.DayOfWeek, t.AcademicYear })
                .IsUnique()
                .HasFilter("\"Status\" = 'Active'");

            modelBuilder.Entity<SchoolCalendarGrade>()
                .HasKey(scg => new { scg.CalendarEventId, scg.Grade });

            // Seed Data
            var adminId = Guid.NewGuid();
            var teacherId = Guid.NewGuid();
            var studentId = Guid.NewGuid();

            modelBuilder.Entity<User>().HasData(
                new User
                {
                    Id = adminId,
                    Name = "Admin User",
                    CNIC = EncryptionUtility.Encrypt("42101-1234567-1"),
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                    Role = "Admin",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                },
                new User
                {
                    Id = teacherId,
                    Name = "Sara Khan",
                    CNIC = EncryptionUtility.Encrypt("42201-9876543-2"),
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("TCH-00001"),
                    Role = "Teacher",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                },
                new User
                {
                    Id = studentId,
                    Name = "Ali Raza",
                    CNIC = EncryptionUtility.Encrypt("35202-1122334-5"),
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("STU-00001"),
                    Role = "Student",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                }
            );

            modelBuilder.Entity<TeacherProfile>().HasData(
                new TeacherProfile
                {
                    Id = Guid.NewGuid(),
                    UserId = teacherId,
                    SerialId = "TCH-00001",
                    Department = "General",
                    IsHomeroom = true
                }
            );

            modelBuilder.Entity<StudentProfile>().HasData(
                new StudentProfile
                {
                    Id = Guid.NewGuid(),
                    UserId = studentId,
                    EnrollmentId = "STU-00001",
                    Class = "10th",
                    Section = "A"
                }
            );
        }
    }
}
