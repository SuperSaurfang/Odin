using System;
using System.Collections.Generic;

namespace Thor.Models.Database;

public class Comment : IEntity<int>
{
    public int Id { get; set; }
    public int ArticleId { get; set; }
    public string UserId { get; set; } = string.Empty;
    public int? AnswerOfId { get; set; }
    public string CommentText { get; set; } = string.Empty;
    public DateTime CreationDate { get; set; }
    public CommentStatus Status { get; set; }
    public virtual ICollection<Comment> Replies { get; set; } = [];
    public virtual Comment? AnswerOf { get; set; }
    public virtual Article? Article { get; set; }
}


