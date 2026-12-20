using AutoCare.DTO.Login;
using AutoCare.Models;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;

namespace AutoCare.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("AllowAll")]
    public class LogController : ControllerBase
    {
        AutoCareDbContext db = new AutoCareDbContext();

        [HttpPost("signin")]
        public IActionResult SignIn([FromBody] SignInDto signInDto)
        {
            if (signInDto == null || string.IsNullOrEmpty(signInDto.Email) || string.IsNullOrEmpty(signInDto.Password))
            {
                return BadRequest(new { message = "Email and password are required" });
            }

            var user = db.Users.FirstOrDefault(u => u.Email == signInDto.Email && u.Password == signInDto.Password);

            if (user != null)
            {
                // Use ?? "" so a NULL column in SQL Server never throws NullReferenceException
                HttpContext.Session.SetString("UserId", user.UserId.ToString());
                HttpContext.Session.SetString("FullName", user.FullName ?? "");
                HttpContext.Session.SetString("Email", user.Email ?? "");
                HttpContext.Session.SetString("Role", user.Role ?? "User");

                return Ok(new
                {
                    message = "Sign in successful",
                    userId = user.UserId,
                    fullName = user.FullName ?? "",
                    email = user.Email ?? "",
                    role = user.Role ?? "User"
                });
            }
            else
            {
                return Unauthorized(new { message = "Invalid email or password" });
            }
        }


        [HttpPost("signup")]
        public IActionResult SignUp([FromBody] SignUpDto signUpDto)
        {
            // 3. Prevent duplicate emails
            bool emailExists = db.Users.Any(u => u.Email == signUpDto.Email);
            if (emailExists)
            {
                return BadRequest(new { message = "Email is already registered" });
            }

            User user = new User
            {
                FullName = signUpDto.FullName,
                Email = signUpDto.Email,
                Password = signUpDto.Password,
                Role = string.IsNullOrEmpty(signUpDto.Role) ? "Customer" : signUpDto.Role,
                IsActive = true,
                CreatedAt = DateTime.Now
            };

            db.Users.Add(user);
            db.SaveChanges();

            return Ok(new { message = "Sign up successful" });
        }

        [HttpPost("signout")]
        public IActionResult SignOut()
        {
            HttpContext.Session.Clear();
            return Ok(new { message = "Sign out successful" });
        }
    }
}

