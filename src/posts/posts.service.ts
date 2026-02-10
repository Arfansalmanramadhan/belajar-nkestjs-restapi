import { InjectModel } from '@mongoloquent/nestjs';
import { Injectable } from '@nestjs/common';
import { Post } from './posts.model';
import { ObjectId } from 'mongodb';


interface IPostCreate {
    title: string; 
    description: string
}
@Injectable()
export class PostsService {
    constructor(@InjectModel(Post) private readonly postModel: typeof Post) {}

    async createPost(body: IPostCreate){
        const post = await this.postModel.create(body);

        return post
    }

    async getPosts() {
        const posts = await this.postModel.get()
        return posts
    } 

    async getPostById(id: ObjectId) {
        const post = await this.postModel.with('comments').where(`_id`, id).first();
        return post
    }

    async updatePost(id : ObjectId, body: IPostCreate){
        const post = await this.postModel.where(`_id`, id).update(body)
        return post
    }
    async declarePost(id : ObjectId){
        const post = await this.postModel.where(`_id`, id).delete()
        return post
    }

}
