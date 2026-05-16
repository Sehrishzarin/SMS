using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace EduManage.Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateSchedulingModels : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "StudentProfiles",
                keyColumn: "Id",
                keyValue: new Guid("c0bfde0b-542e-4bd3-ac95-a3e71de013a8"));

            migrationBuilder.DeleteData(
                table: "TeacherProfiles",
                keyColumn: "Id",
                keyValue: new Guid("e34f0ff6-c4b2-4f79-ace4-3857eff2dfed"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("78e842f1-cb57-47af-9d61-31ea9b45f55e"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("12697517-02fb-4676-9569-145320ed6ea9"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("3238c9a0-d4e9-47eb-ae1e-cd4d4dd92c11"));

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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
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
        }
    }
}
