import { BadRequestException, Body, Controller, Get, HttpCode, HttpStatus, NotFoundException, Post } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { Post as PostModel } from '../posts/posts.model';
import { ObjectId } from 'mongodb';
import { InjectModel } from '@mongoloquent/nestjs';

@Controller('comments')
export class CommentsController {
    constructor(private readonly commentsServernice : CommentsService,
    @InjectModel(PostModel) private readonly postModel: typeof PostModel
    ){}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createComment(
        @Body(`comment`) comment: string,
        @Body(`postId`) postId: string,
    ){
        if(!comment) throw new BadRequestException(`comen`)
        if(!postId) throw new BadRequestException(`comen`)

        const _postid = new ObjectId(postId)

        const post = await this.postModel.where(`_id`, _postid).first
        if(!post)  throw new NotFoundException(`'post not fouund`)
        const newCommenmt = await this.commentsServernice.createComments({
            comment,
            postId:_postid
        })
        return newCommenmt;
    }
    @Get()
    @HttpCode(HttpStatus.OK)
    async getComments(){
        const comment = await this.commentsServernice.getComment()
        return comment
    }
}
