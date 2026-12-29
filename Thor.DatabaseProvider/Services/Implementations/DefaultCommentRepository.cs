using System.Threading.Tasks;
using System.Collections.Generic;
using System.Linq;
using Thor.DatabaseProvider.Context;
using Thor.DatabaseProvider.Services.Api;
using Microsoft.Extensions.Logging;
using Thor.Models.Database;

namespace Thor.DatabaseProvider.Services.Implementations;

internal class DefaultCommentRepository : IThorCommentRepository
{
    private readonly ThorContext context;
    private readonly ILogger<DefaultCommentRepository> logger;

    public DefaultCommentRepository(ThorContext context, ILogger<DefaultCommentRepository> logger)
    {
        this.context = context;
        this.logger = logger;
    }

    public async Task<Comment> CreateComment(Comment comment)
    {
        context.Comments.Add(comment);
        await context.SaveChangesAsync();
        return comment;
    }

    public Comment GetComment(int id) 
    {
        return context.Comments.FirstOrDefault(i => i.Id == id);
    }

    public async Task<IEnumerable<Comment>> DeleteComments()
    {
        var comments = GetComments().Where(c => c.Status == CommentStatus.Trash);
        context.Comments.RemoveRange(comments);
        await context.SaveChangesAsync();
        return GetComments();
    }

    public IQueryable<Comment> GetComments()
    {
        return context.Comments
            .AsQueryable();
    }

    public async Task<Comment> UpdateComment(Comment comment)
    {
        context.Comments.Update(comment);
        await context.SaveChangesAsync();
        return comment;
    }
}