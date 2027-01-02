using CommentDto = Thor.Models.Dto.Comment;
using CommentDb = Thor.Models.Database.Comment;
using System.Collections.Generic;
using System;
using System.Linq;
using Thor.Models.Database;
using Thor.Models.Dto.Responses;

namespace Thor.Models.Mapping;

public static class CommentMapping
{
    private static Dictionary<string, CommentStatus> statusMap = new ()
    {
        { "new", CommentStatus.New },
        { "released", CommentStatus.Released },
        { "spam", CommentStatus.Spam },
        { "trash", CommentStatus.Trash },
    };
    public static CommentDto ToCommentDto(this CommentDb comment)
    {
        var commentDto = new CommentDto
        {
            CommentId = comment.Id,
            UserId = comment.UserId,
            CommentText = comment.CommentText,
            CreationDate = comment.CreationDate,
            ArticleId = comment.ArticleId,
            Status = comment.Status.MapStatus(),
        };

        if (comment.Replies.Count > 0)
        {
            commentDto.Replies = comment.Replies.ToCommentDtos();
        }

        if(comment.Article is not null) 
        {
            commentDto.Article = comment.Article.ToArticleDto();
        }

        return commentDto;
    }

    public static IEnumerable<CommentDto> ToCommentDtos(this IEnumerable<CommentDb> comments)
    {
        return comments.ConvertList(c => c.ToCommentDto());
    }

    public static CommentDb ToCommentDb(this CommentDto comment) 
    {
        var commentDb = new CommentDb 
        {
            Id = comment.CommentId,
            UserId = comment.UserId ?? comment.User!.UserId,
            CommentText = comment.CommentText,
            CreationDate = DateTime.UtcNow,
            ArticleId = comment.ArticleId,
            Status = comment.Status.MapStatus(),
            AnswerOfId = comment.AnswerOfId,
        };

        if(comment.AnswerOf is not null) 
        {
            commentDb.AnswerOf = comment.AnswerOf.ToCommentDb();
        }

        if(comment.Replies is not null) 
        {
            commentDb.Replies = comment.Replies.ToCommentDbs().ToList();
        }

        return commentDb;
    }

    public static IEnumerable<CommentDb> ToCommentDbs(this IEnumerable<CommentDto> comments) 
    {
        return comments.ConvertList(c => c.ToCommentDb());
    }

    private static CommentStatus MapStatus(this string value) {
        if(!statusMap.ContainsKey(value)) {
            throw new ArgumentException(nameof(value));
        }

        return statusMap[value];
    }

    private static string MapStatus(this CommentStatus status) 
    {
        return statusMap.FirstOrDefault(i => i.Value == status).Key;
    }

    public static StatusResponse<CommentDto> ToUpdateResponse(this CommentDb comment)
    {
        var statusResponse = StatusResponse<CommentDto>.UpdateResponse();
        statusResponse.Change = comment is null ? Change.NoChange : Change.Change;
        statusResponse.Model = comment!.ToCommentDto();
        return statusResponse;
    }

    public static StatusResponse<CommentDto> ToCreateResponse(this CommentDb comment)
    {
        var statusResponse = StatusResponse<CommentDto>.CreateResponse();
        statusResponse.Change = comment is null ? Change.NoChange : Change.Change;
        statusResponse.Model = comment!.ToCommentDto();
        return statusResponse;
    }

    public static StatusResponse<IEnumerable<CommentDto>> ToDeleteResponse(this IEnumerable<CommentDb> comment)
    {
        var statusResponse = StatusResponse<IEnumerable<CommentDto>>.DeleteResponse();
        statusResponse.Change = comment is null ? Change.NoChange : Change.Change;
        statusResponse.Model = comment!.ToCommentDtos();
        return statusResponse;
    }
}