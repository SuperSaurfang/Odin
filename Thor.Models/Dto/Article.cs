using System;
using System.Collections.Generic;

namespace Thor.Models.Dto;

public class Article
{
  public int ArticleId { get; set; }
  public string UserId { get; set; } = string.Empty;
  public required string Title { get; set; }
  public string ArticleText { get; set; } = string.Empty;
  public DateTime CreationDate { get; set; }
  public DateTime ModificationDate { get; set; }
  public bool HasCommentsEnabled { get; set; }
  public bool HasDateAuthorEnabled { get; set; }
  public string Status { get; set; } = string.Empty;
  public string Link { get; set; } = string.Empty;
  public User? User { get; set; }
  public IEnumerable<Comment> Comments { get; set; } = [];  
  public IEnumerable<Category> Categories { get; set; } = [];
  public IEnumerable<Tag> Tags { get; set; } = [];
}
