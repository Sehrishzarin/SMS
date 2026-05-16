using System.Security.Claims;
using EduManage.Api.Models;
using EduManage.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EduManage.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _authService;

        public AuthController(AuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            try
            {
                var result = await _authService.AuthenticateAsync(request);
                if (result == null)
                {
                    return Unauthorized(new { message = "Invalid credentials. Please check your CNIC and password." });
                }

                return Ok(result);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> GetMe()
        {
            var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdString) || !Guid.TryParse(userIdString, out Guid userId))
            {
                return Unauthorized();
            }

            var result = await _authService.GetMeAsync(userId);
            if (result == null)
            {
                return Unauthorized();
            }

            return Ok(new {
                userId = result.UserId,
                name = result.Name,
                role = result.Role,
                profileId = result.ProfileId
            });
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            // For phase 1, frontend just clears token. If we implement token blacklisting, we do it here.
            return Ok(new { message = "Logged out successfully." });
        }
    }
}
