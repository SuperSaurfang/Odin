import { User } from '@auth0/auth0-angular';
import { Article } from './article';

export type CommentStatus = 'new' | 'released' | 'spam' | 'trash'

export type Comment = {
    commentId?: number;
    articleId?: number;
    article?: Article;
    userMail?: string;
    commentText?: string;
    creationDate?: Date;
    answerOf?: Comment;
    answerOfId?: number;
    replies?: Comment[];
    userId?: string;
    user?: User;
    status?: CommentStatus;
}
