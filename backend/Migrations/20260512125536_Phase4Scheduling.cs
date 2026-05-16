using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace EduManage.Api.Migrations
{
    /// <inheritdoc />
    public partial class Phase4Scheduling : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "StudentProfiles",
                keyColumn: "Id",
                keyValue: new Guid("88f94d38-9957-4c87-b90e-5f26a430496c"));

            migrationBuilder.DeleteData(
                table: "TeacherProfiles",
                keyColumn: "Id",
                keyValue: new Guid("e8caecd6-c09e-43f6-b9aa-446b5b1726aa"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("260d82ef-5cf9-4520-ae00-92fa39b7d130"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("263e3a94-763e-4154-ab82-32627f70c317"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("5a68580f-b825-47b2-8a72-2ebc3a394603"));

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CNIC", "CreatedAt", "IsActive", "Name", "PasswordHash", "Role" },
                values: new object[,]
                {
                    { new Guid("54e17b07-92b2-4634-864d-e27d1319fb14"), "sTDNkxfJ623XUNR5qdd28w==", new DateTime(2026, 5, 12, 12, 55, 34, 563, DateTimeKind.Utc).AddTicks(2953), true, "Ali Raza", "$2a$11$iLbV2STBdygXfmbwUlcRhOHLCny7u1Bs1S8BHbnn6ndX/xPbtHJcO", "Student" },
                    { new Guid("7db9255a-cbfe-45ce-8c55-3134f282b182"), "7RitjiDXgA2liwPHzBIumw==", new DateTime(2026, 5, 12, 12, 55, 34, 313, DateTimeKind.Utc).AddTicks(9149), true, "Sara Khan", "$2a$11$eWiQxZ.jyUwg1iJrIJzjaOh2BNNtGbPCuviYXs/3Ea6ulcrnuk2oO", "Teacher" },
                    { new Guid("d4983634-dc6c-49a2-b32f-f7534252df8e"), "FXP070GNxO1BsJHhRq+ZdA==", new DateTime(2026, 5, 12, 12, 55, 34, 42, DateTimeKind.Utc).AddTicks(7406), true, "Admin User", "$2a$11$qFj3ejXmpHzUWh4xzmGd/u.rjXjOyK.hPJjYRz05S1G2nzrDw32P6", "Admin" }
                });

            migrationBuilder.InsertData(
                table: "StudentProfiles",
                columns: new[] { "Id", "AdmissionDate", "AdmissionRemarks", "AllergyDetails", "BloodGroup", "Class", "CreatedAt", "CurrentMedications", "DateOfBirth", "DoctorName", "DoctorPhone", "EmergencyContactName", "EmergencyContactPhone", "EmergencyContactRelation", "EnrollmentId", "Gender", "GuardianAddress", "GuardianCNIC", "GuardianEmail", "GuardianName", "GuardianOccupation", "GuardianPhone", "GuardianRelation", "HasAllergies", "HasChronicCondition", "HomeAddress", "MedicalConditions", "Nationality", "PersonalEmail", "PersonalPhone", "PreviousGrade", "PreviousSchool", "Religion", "Section", "UpdatedAt", "UserId" },
                values: new object[] { new Guid("a928260e-d70d-452f-ab97-021bcc862f5e"), new DateTime(2026, 5, 12, 12, 55, 34, 565, DateTimeKind.Utc).AddTicks(533), null, null, null, "10th", new DateTime(2026, 5, 12, 12, 55, 34, 565, DateTimeKind.Utc).AddTicks(692), null, null, null, null, null, null, null, "STU-00001", null, null, null, null, null, null, null, null, false, false, null, null, null, null, null, null, null, null, "A", null, new Guid("54e17b07-92b2-4634-864d-e27d1319fb14") });

            migrationBuilder.InsertData(
                table: "TeacherProfiles",
                columns: new[] { "Id", "Department", "IsHomeroom", "JoiningDate", "MonthlySalary", "Qualification", "SerialId", "SubjectSpeciality", "UserId" },
                values: new object[] { new Guid("6c6e5927-327e-4db5-a9af-76cb9fb8ec3b"), "General", true, null, null, null, "TCH-00001", null, new Guid("7db9255a-cbfe-45ce-8c55-3134f282b182") });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "StudentProfiles",
                keyColumn: "Id",
                keyValue: new Guid("a928260e-d70d-452f-ab97-021bcc862f5e"));

            migrationBuilder.DeleteData(
                table: "TeacherProfiles",
                keyColumn: "Id",
                keyValue: new Guid("6c6e5927-327e-4db5-a9af-76cb9fb8ec3b"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("d4983634-dc6c-49a2-b32f-f7534252df8e"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("54e17b07-92b2-4634-864d-e27d1319fb14"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("7db9255a-cbfe-45ce-8c55-3134f282b182"));

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CNIC", "CreatedAt", "IsActive", "Name", "PasswordHash", "Role" },
                values: new object[,]
                {
                    { new Guid("260d82ef-5cf9-4520-ae00-92fa39b7d130"), "FXP070GNxO1BsJHhRq+ZdA==", new DateTime(2026, 5, 12, 12, 31, 15, 972, DateTimeKind.Utc).AddTicks(4972), true, "Admin User", "$2a$11$OcQCT89gPthKg7/DZRyLjO5dtD6K1MXIz2/2ia9IL7pTlNgrzEnWa", "Admin" },
                    { new Guid("263e3a94-763e-4154-ab82-32627f70c317"), "sTDNkxfJ623XUNR5qdd28w==", new DateTime(2026, 5, 12, 12, 31, 16, 528, DateTimeKind.Utc).AddTicks(4422), true, "Ali Raza", "$2a$11$HZvsSB/xNyizm02HKLHGYeV1OX.qqXwb9DroWfg3s0KagWSzQDL2y", "Student" },
                    { new Guid("5a68580f-b825-47b2-8a72-2ebc3a394603"), "7RitjiDXgA2liwPHzBIumw==", new DateTime(2026, 5, 12, 12, 31, 16, 265, DateTimeKind.Utc).AddTicks(6607), true, "Sara Khan", "$2a$11$spZE0hO/gpck7t2F57Hexeu2oxk71TiGI1kbTCGJIvJ8twABPaPPO", "Teacher" }
                });

            migrationBuilder.InsertData(
                table: "StudentProfiles",
                columns: new[] { "Id", "AdmissionDate", "AdmissionRemarks", "AllergyDetails", "BloodGroup", "Class", "CreatedAt", "CurrentMedications", "DateOfBirth", "DoctorName", "DoctorPhone", "EmergencyContactName", "EmergencyContactPhone", "EmergencyContactRelation", "EnrollmentId", "Gender", "GuardianAddress", "GuardianCNIC", "GuardianEmail", "GuardianName", "GuardianOccupation", "GuardianPhone", "GuardianRelation", "HasAllergies", "HasChronicCondition", "HomeAddress", "MedicalConditions", "Nationality", "PersonalEmail", "PersonalPhone", "PreviousGrade", "PreviousSchool", "Religion", "Section", "UpdatedAt", "UserId" },
                values: new object[] { new Guid("88f94d38-9957-4c87-b90e-5f26a430496c"), new DateTime(2026, 5, 12, 12, 31, 16, 530, DateTimeKind.Utc).AddTicks(2359), null, null, null, "10th", new DateTime(2026, 5, 12, 12, 31, 16, 530, DateTimeKind.Utc).AddTicks(2535), null, null, null, null, null, null, null, "STU-00001", null, null, null, null, null, null, null, null, false, false, null, null, null, null, null, null, null, null, "A", null, new Guid("263e3a94-763e-4154-ab82-32627f70c317") });

            migrationBuilder.InsertData(
                table: "TeacherProfiles",
                columns: new[] { "Id", "Department", "IsHomeroom", "JoiningDate", "MonthlySalary", "Qualification", "SerialId", "SubjectSpeciality", "UserId" },
                values: new object[] { new Guid("e8caecd6-c09e-43f6-b9aa-446b5b1726aa"), "General", true, null, null, null, "TCH-00001", null, new Guid("5a68580f-b825-47b2-8a72-2ebc3a394603") });
        }
    }
}
