import { InjectModel } from '@mongoloquent/nestjs';
import { Injectable } from '@nestjs/common';
import { Comment } from './comments.model';
import { ObjectId } from 'mongodb';

interface ICreateComment {
    comment : string;
    postId: ObjectId;
}
@Injectable()
export class CommentsService {
    constructor(@InjectModel(Comment) private readonly commentsModel: typeof Comment){}

    async createComments(body :ICreateComment){
        const comment = await this.commentsModel.create(body)
        return comment
    }
    async getComment(){
        const comment = await this.commentsModel.with(`post`).get()
        return comment
    }
}
