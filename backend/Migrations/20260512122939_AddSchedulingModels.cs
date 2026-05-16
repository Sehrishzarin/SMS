using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace EduManage.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddSchedulingModels : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Classrooms",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                    Grade = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                    Section = table.Column<string>(type: "TEXT", maxLength: 10, nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    RoomNumber = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    Capacity = table.Column<int>(type: "INTEGER", nullable: true),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Classrooms", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "PeriodSlots",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    StartTime = table.Column<TimeSpan>(type: "TEXT", nullable: false),
                    EndTime = table.Column<TimeSpan>(type: "TEXT", nullable: false),
                    IsBreak = table.Column<bool>(type: "INTEGER", nullable: false),
                    SortOrder = table.Column<int>(type: "INTEGER", nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PeriodSlots", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Subjects",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                    Code = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    Grade = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    Description = table.Column<string>(type: "TEXT", nullable: true),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Subjects", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Name = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                    CNIC = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false),
                    PasswordHash = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                    Role = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ExamSchedules",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    ClassroomId = table.Column<Guid>(type: "TEXT", nullable: false),
                    SubjectId = table.Column<Guid>(type: "TEXT", nullable: false),
                    ExamType = table.Column<string>(type: "TEXT", nullable: false),
                    ExamDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    StartTime = table.Column<TimeSpan>(type: "TEXT", nullable: false),
                    EndTime = table.Column<TimeSpan>(type: "TEXT", nullable: false),
                    RoomNumber = table.Column<string>(type: "TEXT", nullable: true),
                    TotalMarks = table.Column<int>(type: "INTEGER", nullable: true),
                    Instructions = table.Column<string>(type: "TEXT", nullable: true),
                    AcademicYear = table.Column<string>(type: "TEXT", nullable: false),
                    Status = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    ModifiedAt = table.Column<DateTime>(type: "TEXT", nullable: true),
                    ModifiedBy = table.Column<Guid>(type: "TEXT", nullable: true),
                    ModifierId = table.Column<Guid>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ExamSchedules", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ExamSchedules_Classrooms_ClassroomId",
                        column: x => x.ClassroomId,
                        principalTable: "Classrooms",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ExamSchedules_Subjects_SubjectId",
                        column: x => x.SubjectId,
                        principalTable: "Subjects",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ExamSchedules_Users_ModifierId",
                        column: x => x.ModifierId,
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "SchoolCalendars",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: true),
                    EventType = table.Column<string>(type: "TEXT", nullable: false),
                    StartDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    EndDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    IsFullDay = table.Column<bool>(type: "INTEGER", nullable: false),
                    StartTime = table.Column<TimeSpan>(type: "TEXT", nullable: true),
                    EndTime = table.Column<TimeSpan>(type: "TEXT", nullable: true),
                    AffectsAll = table.Column<bool>(type: "INTEGER", nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedBy = table.Column<Guid>(type: "TEXT", nullable: true),
                    CreatorId = table.Column<Guid>(type: "TEXT", nullable: true),
                    Status = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SchoolCalendars", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SchoolCalendars_Users_CreatorId",
                        column: x => x.CreatorId,
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "StudentProfiles",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    UserId = table.Column<Guid>(type: "TEXT", nullable: false),
                    EnrollmentId = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Class = table.Column<string>(type: "TEXT", maxLength: 50, nullable: false),
                    Section = table.Column<string>(type: "TEXT", maxLength: 10, nullable: false),
                    DateOfBirth = table.Column<DateTime>(type: "TEXT", nullable: true),
                    Gender = table.Column<string>(type: "TEXT", maxLength: 10, nullable: true),
                    BloodGroup = table.Column<string>(type: "TEXT", maxLength: 5, nullable: true),
                    Nationality = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    Religion = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    HomeAddress = table.Column<string>(type: "TEXT", nullable: true),
                    PersonalEmail = table.Column<string>(type: "TEXT", maxLength: 150, nullable: true),
                    PersonalPhone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    GuardianName = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                    GuardianRelation = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    GuardianCNIC = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    GuardianPhone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    GuardianEmail = table.Column<string>(type: "TEXT", maxLength: 150, nullable: true),
                    GuardianOccupation = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                    GuardianAddress = table.Column<string>(type: "TEXT", nullable: true),
                    EmergencyContactName = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                    EmergencyContactPhone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    EmergencyContactRelation = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    HasAllergies = table.Column<bool>(type: "INTEGER", nullable: false),
                    AllergyDetails = table.Column<string>(type: "TEXT", nullable: true),
                    HasChronicCondition = table.Column<bool>(type: "INTEGER", nullable: false),
                    MedicalConditions = table.Column<string>(type: "TEXT", nullable: true),
                    CurrentMedications = table.Column<string>(type: "TEXT", nullable: true),
                    DoctorName = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                    DoctorPhone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                    AdmissionDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                    PreviousSchool = table.Column<string>(type: "TEXT", maxLength: 150, nullable: true),
                    PreviousGrade = table.Column<string>(type: "TEXT", maxLength: 50, nullable: true),
                    AdmissionRemarks = table.Column<string>(type: "TEXT", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StudentProfiles", x => x.Id);
                    table.ForeignKey(
                        name: "FK_StudentProfiles_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TeacherProfiles",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    UserId = table.Column<Guid>(type: "TEXT", nullable: false),
                    SerialId = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Department = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                    IsHomeroom = table.Column<bool>(type: "INTEGER", nullable: false),
                    MonthlySalary = table.Column<decimal>(type: "TEXT", nullable: true),
                    JoiningDate = table.Column<DateTime>(type: "TEXT", nullable: true),
                    Qualification = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true),
                    SubjectSpeciality = table.Column<string>(type: "TEXT", maxLength: 100, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TeacherProfiles", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TeacherProfiles_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "SchoolCalendarGrades",
                columns: table => new
                {
                    CalendarEventId = table.Column<Guid>(type: "TEXT", nullable: false),
                    Grade = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SchoolCalendarGrades", x => new { x.CalendarEventId, x.Grade });
                    table.ForeignKey(
                        name: "FK_SchoolCalendarGrades_SchoolCalendars_CalendarEventId",
                        column: x => x.CalendarEventId,
                        principalTable: "SchoolCalendars",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ClassroomEnrollments",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    ClassroomId = table.Column<Guid>(type: "TEXT", nullable: false),
                    StudentId = table.Column<Guid>(type: "TEXT", nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    EnrolledAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    Status = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ClassroomEnrollments", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ClassroomEnrollments_Classrooms_ClassroomId",
                        column: x => x.ClassroomId,
                        principalTable: "Classrooms",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ClassroomEnrollments_StudentProfiles_StudentId",
                        column: x => x.StudentId,
                        principalTable: "StudentProfiles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "CourseAssignments",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    ClassroomId = table.Column<Guid>(type: "TEXT", nullable: false),
                    SubjectId = table.Column<Guid>(type: "TEXT", nullable: false),
                    TeacherId = table.Column<Guid>(type: "TEXT", nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CourseAssignments", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CourseAssignments_Classrooms_ClassroomId",
                        column: x => x.ClassroomId,
                        principalTable: "Classrooms",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CourseAssignments_Subjects_SubjectId",
                        column: x => x.SubjectId,
                        principalTable: "Subjects",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CourseAssignments_TeacherProfiles_TeacherId",
                        column: x => x.TeacherId,
                        principalTable: "TeacherProfiles",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TimetableSlots",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "TEXT", nullable: false),
                    CourseAssignmentId = table.Column<Guid>(type: "TEXT", nullable: false),
                    PeriodSlotId = table.Column<Guid>(type: "TEXT", nullable: false),
                    DayOfWeek = table.Column<int>(type: "INTEGER", nullable: false),
                    AcademicYear = table.Column<string>(type: "TEXT", nullable: false),
                    Status = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    ModifiedAt = table.Column<DateTime>(type: "TEXT", nullable: true),
                    ModifiedBy = table.Column<Guid>(type: "TEXT", nullable: true),
                    ModifierId = table.Column<Guid>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TimetableSlots", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TimetableSlots_CourseAssignments_CourseAssignmentId",
                        column: x => x.CourseAssignmentId,
                        principalTable: "CourseAssignments",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TimetableSlots_PeriodSlots_PeriodSlotId",
                        column: x => x.PeriodSlotId,
                        principalTable: "PeriodSlots",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TimetableSlots_Users_ModifierId",
                        column: x => x.ModifierId,
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CNIC", "CreatedAt", "IsActive", "Name", "PasswordHash", "Role" },
                values: new object[,]
                {
                    { new Guid("12697517-02fb-4676-9569-145320ed6ea9"), "sTDNkxfJ623XUNR5qdd28w==", new DateTime(2026, 5, 12, 12, 29, 35, 74, DateTimeKind.Utc).AddTicks(6193), true, "Ali Raza", "$2a$11$VSzaFHe8rkJR98W9ktnBzeDvMmHPPOmoQFIVdVzvkAi3G5BlMGlzu", "Student" },
                    { new Guid("3238c9a0-d4e9-47eb-ae1e-cd4d4dd92c11"), "7RitjiDXgA2liwPHzBIumw==", new DateTime(2026, 5, 12, 12, 29, 34, 844, DateTimeKind.Utc).AddTicks(6543), true, "Sara Khan", "$2a$11$4ptPkBvU4cX8BtPVJf2LyO95gfuenNlIKONyPxIEhd2viR2qBLegK", "Teacher" },
                    { new Guid("78e842f1-cb57-47af-9d61-31ea9b45f55e"), "FXP070GNxO1BsJHhRq+ZdA==", new DateTime(2026, 5, 12, 12, 29, 34, 605, DateTimeKind.Utc).AddTicks(661), true, "Admin User", "$2a$11$lEtfE2oHtzUlSC/QR1UCt.5DLihpZyrCC8xM/TQw4pyJSYtL/2dlm", "Admin" }
                });

            migrationBuilder.InsertData(
                table: "StudentProfiles",
                columns: new[] { "Id", "AdmissionDate", "AdmissionRemarks", "AllergyDetails", "BloodGroup", "Class", "CreatedAt", "CurrentMedications", "DateOfBirth", "DoctorName", "DoctorPhone", "EmergencyContactName", "EmergencyContactPhone", "EmergencyContactRelation", "EnrollmentId", "Gender", "GuardianAddress", "GuardianCNIC", "GuardianEmail", "GuardianName", "GuardianOccupation", "GuardianPhone", "GuardianRelation", "HasAllergies", "HasChronicCondition", "HomeAddress", "MedicalConditions", "Nationality", "PersonalEmail", "PersonalPhone", "PreviousGrade", "PreviousSchool", "Religion", "Section", "UpdatedAt", "UserId" },
                values: new object[] { new Guid("c0bfde0b-542e-4bd3-ac95-a3e71de013a8"), new DateTime(2026, 5, 12, 12, 29, 35, 76, DateTimeKind.Utc).AddTicks(3499), null, null, null, "10th", new DateTime(2026, 5, 12, 12, 29, 35, 76, DateTimeKind.Utc).AddTicks(3682), null, null, null, null, null, null, null, "STU-00001", null, null, null, null, null, null, null, null, false, false, null, null, null, null, null, null, null, null, "A", null, new Guid("12697517-02fb-4676-9569-145320ed6ea9") });

            migrationBuilder.InsertData(
                table: "TeacherProfiles",
                columns: new[] { "Id", "Department", "IsHomeroom", "JoiningDate", "MonthlySalary", "Qualification", "SerialId", "SubjectSpeciality", "UserId" },
                values: new object[] { new Guid("e34f0ff6-c4b2-4f79-ace4-3857eff2dfed"), "General", true, null, null, null, "TCH-00001", null, new Guid("3238c9a0-d4e9-47eb-ae1e-cd4d4dd92c11") });

            migrationBuilder.CreateIndex(
                name: "IX_ClassroomEnrollments_ClassroomId",
                table: "ClassroomEnrollments",
                column: "ClassroomId");

            migrationBuilder.CreateIndex(
                name: "IX_ClassroomEnrollments_StudentId_AcademicYear",
                table: "ClassroomEnrollments",
                columns: new[] { "StudentId", "AcademicYear" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_CourseAssignments_ClassroomId_SubjectId_AcademicYear",
                table: "CourseAssignments",
                columns: new[] { "ClassroomId", "SubjectId", "AcademicYear" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_CourseAssignments_SubjectId",
                table: "CourseAssignments",
                column: "SubjectId");

            migrationBuilder.CreateIndex(
                name: "IX_CourseAssignments_TeacherId",
                table: "CourseAssignments",
                column: "TeacherId");

            migrationBuilder.CreateIndex(
                name: "IX_ExamSchedules_ClassroomId",
                table: "ExamSchedules",
                column: "ClassroomId");

            migrationBuilder.CreateIndex(
                name: "IX_ExamSchedules_ModifierId",
                table: "ExamSchedules",
                column: "ModifierId");

            migrationBuilder.CreateIndex(
                name: "IX_ExamSchedules_SubjectId",
                table: "ExamSchedules",
                column: "SubjectId");

            migrationBuilder.CreateIndex(
                name: "IX_SchoolCalendars_CreatorId",
                table: "SchoolCalendars",
                column: "CreatorId");

            migrationBuilder.CreateIndex(
                name: "IX_StudentProfiles_EnrollmentId",
                table: "StudentProfiles",
                column: "EnrollmentId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_StudentProfiles_UserId",
                table: "StudentProfiles",
                column: "UserId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Subjects_Code_Grade",
                table: "Subjects",
                columns: new[] { "Code", "Grade" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_TeacherProfiles_SerialId",
                table: "TeacherProfiles",
                column: "SerialId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_TeacherProfiles_UserId",
                table: "TeacherProfiles",
                column: "UserId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_TimetableSlots_CourseAssignmentId_PeriodSlotId_DayOfWeek_AcademicYear",
                table: "TimetableSlots",
                columns: new[] { "CourseAssignmentId", "PeriodSlotId", "DayOfWeek", "AcademicYear" },
                unique: true,
                filter: "\"Status\" = 'Active'");

            migrationBuilder.CreateIndex(
                name: "IX_TimetableSlots_ModifierId",
                table: "TimetableSlots",
                column: "ModifierId");

            migrationBuilder.CreateIndex(
                name: "IX_TimetableSlots_PeriodSlotId",
                table: "TimetableSlots",
                column: "PeriodSlotId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_CNIC",
                table: "Users",
                column: "CNIC",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ClassroomEnrollments");

            migrationBuilder.DropTable(
                name: "ExamSchedules");

            migrationBuilder.DropTable(
                name: "SchoolCalendarGrades");

            migrationBuilder.DropTable(
                name: "TimetableSlots");

            migrationBuilder.DropTable(
                name: "StudentProfiles");

            migrationBuilder.DropTable(
                name: "SchoolCalendars");

            migrationBuilder.DropTable(
                name: "CourseAssignments");

            migrationBuilder.DropTable(
                name: "PeriodSlots");

            migrationBuilder.DropTable(
                name: "Classrooms");

            migrationBuilder.DropTable(
                name: "Subjects");

            migrationBuilder.DropTable(
                name: "TeacherProfiles");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
