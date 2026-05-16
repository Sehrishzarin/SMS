namespace EduManage.Api.Models
{
    public class LoginRequest
    {
        public string CNIC { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class AuthResponse
    {
        public string Token { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string? ProfileId { get; set; }
    }
}
