import { BadRequestException, Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { PostsService } from './posts.service';
import { ObjectId } from 'mongodb';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createPost(
        @Body(`title`) title: string,
        @Body(`description`) description: string
    ) {
        if (!title) throw new BadRequestException(`judul harus di isi`)
        if (!description) throw new BadRequestException(`description harus di isi`)
        const newPost = await this.postsService.createPost({
            title,
            description
        })
        console.log(newPost)
        return {
            message: `berhasil`,
            post: newPost
        }
    }

    @Get()
    @HttpCode(HttpStatus.OK)
    async getPosts() {
        const posts = this.postsService.getPosts();
        
        // if(posts === 0) throw new BadRequestException(`post not found`)
        return posts
    }

    @Get(`:id`)
    @HttpCode(HttpStatus.OK)
    async getPost(@Param(`id`) id: string) {
        if (!id) throw new BadRequestException(`id is required`)
        const _id = new ObjectId(id);
        const posts = await this.postsService.getPostById(_id)

        if (!posts) throw new NotFoundException(`post not found`)
        // console.log(posts)
        return posts
    }
    @Put(`:id`)
    @HttpCode(HttpStatus.OK)
    async updatePost(
        @Param(`id`) id: string,
        @Body(`title`) title: string,
        @Body(`description`) description: string,
    ) {
        if(!id) throw new BadRequestException(`id is requore`)
        if(!title) throw new BadRequestException(`title is requore`)
        if(!description) throw new BadRequestException(`description is requore`)

        const _id = new ObjectId(id);
        const body = {title, description}
        const post = await this.postsService.updatePost(_id, body);

        if (!post) throw new NotFoundException(`post not found`)

        return post
    }
    @Delete(`:id`)
    @HttpCode(HttpStatus.OK)
    async deletePost(@Param(`id`) id:string){
        if(!id) throw new BadRequestException(`id is requore`)
        const _id = new ObjectId(id);
        const post =  await this.postsService.declarePost(_id)
        if (!post) throw new NotFoundException(`post not found`)
        if(post == 0) throw new BadRequestException(`post not found`)
        return {
            message: "data berhasil di hapus"
        }
    }
}   
