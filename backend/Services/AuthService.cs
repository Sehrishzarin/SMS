using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using EduManage.Api.Database;
using EduManage.Api.Models;
using EduManage.Api.Utils;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace EduManage.Api.Services
{
    public class AuthService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthService(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        public async Task<AuthResponse?> AuthenticateAsync(LoginRequest request)
        {
            var encryptedCnic = EncryptionUtility.Encrypt(request.CNIC);
            var user = await _context.Users
                .Include(u => u.StudentProfile)
                .Include(u => u.TeacherProfile)
                .SingleOrDefaultAsync(u => u.CNIC == encryptedCnic);

            if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            {
                return null;
            }

            if (!user.IsActive)
            {
                throw new UnauthorizedAccessException("This account has been deactivated. Please contact your administrator.");
            }

            var tokenHandler = new JwtSecurityTokenHandler();
            var secretKey = _config["Jwt:Secret"] ?? "a_very_long_secret_key_for_jwt_auth_1234567890";
            var key = Encoding.ASCII.GetBytes(secretKey);

            var claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
                new Claim(ClaimTypes.Role, user.Role),
                new Claim("name", user.Name)
            };

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddHours(8),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);

            string? profileId = null;
            if (user.Role == "Student" && user.StudentProfile != null) profileId = user.StudentProfile.Id.ToString();
            if (user.Role == "Teacher" && user.TeacherProfile != null) profileId = user.TeacherProfile.Id.ToString();

            return new AuthResponse
            {
                Token = tokenHandler.WriteToken(token),
                Role = user.Role,
                Name = user.Name,
                UserId = user.Id.ToString(),
                ProfileId = profileId
            };
        }

        public async Task<AuthResponse?> GetMeAsync(Guid userId)
        {
            var user = await _context.Users
                .Include(u => u.StudentProfile)
                .Include(u => u.TeacherProfile)
                .SingleOrDefaultAsync(u => u.Id == userId);

            if (user == null) return null;

            string? profileId = null;
            if (user.Role == "Student" && user.StudentProfile != null) profileId = user.StudentProfile.Id.ToString();
            if (user.Role == "Teacher" && user.TeacherProfile != null) profileId = user.TeacherProfile.Id.ToString();

            return new AuthResponse
            {
                Role = user.Role,
                Name = user.Name,
                UserId = user.Id.ToString(),
                ProfileId = profileId,
                Token = "" // Token not needed for /me response usually, but kept for matching DTO
            };
        }
    }
}
