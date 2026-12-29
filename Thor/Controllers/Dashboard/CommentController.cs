using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Thor.DatabaseProvider.Services.Api;
using Thor.Models.Dto;
using Thor.Services.Api;
using Thor.Extensions;
using Thor.Models.Dto.Responses;
using Thor.Models.Mapping;
using Microsoft.EntityFrameworkCore;

namespace Thor.Controllers.Dashboard
{
  [ApiController]
  [Route("api/dashboard/[controller]")]
  public class CommentController : ControllerBase
  {
    private readonly IThorCommentRepository _commentService;
    private readonly IOAuthService _oAuthService;

    public CommentController(IThorCommentRepository commentService, IOAuthService oAuthService)
    {
      _commentService = commentService;
      _oAuthService = oAuthService;
    }

    [Produces("application/json")]
    [HttpGet]
    [Authorize("author")]
    public async Task<ActionResult<IEnumerable<Comment>>> GetComments()
    {
      var result = _commentService.GetComments()
        .Include(c => c.Article);
      var comments = result.ToCommentDtos();
      await _oAuthService.MapUserIdToUser(comments);
      return Ok(comments);
    }

    [Produces("application/json")]
    [HttpPut]
    [Authorize("author")]
    public async Task<ActionResult<StatusResponse<Comment>>> UpdateComment(Comment comment)
    {
      if(comment.CommentId == 0)
      {
        return BadRequest("The comment id cannot be 0.");
      }

      var result = await _commentService.UpdateComment(comment.ToCommentDb());
      var response = result.ToUpdateResponse();
      await _oAuthService.MapUserIdToUser(response.Model);
      return Ok(response);
    }

    [Produces("application/json")]
    [HttpDelete]
    [Authorize("author")]
    public async Task<ActionResult<StatusResponse<IEnumerable<Comment>>>> DeleteComments()
    {
      var result = await _commentService.DeleteComments();
      var response = result.ToDeleteResponse();
      await _oAuthService.MapUserIdToUser(response.Model);
      return Ok(result);
    }

    [Produces("application/json")]
    [HttpPost]
    [Authorize("author")]
    public async Task<ActionResult<StatusResponse<Comment>>> CreateComment(Comment comment)
    {
      if(comment.ArticleId == 0)
      {
        return BadRequest("The article id cannot be 0");
      }
      var result = await _commentService.CreateComment(comment.ToCommentDb());
      var response = result.ToCreateResponse();
      await _oAuthService.MapUserIdToUser(response.Model);
      return Ok(result);
    }

    private ObjectResult InternalError()
    {
      return StatusCode(500, "Internal Server Error");
    }
  }
}