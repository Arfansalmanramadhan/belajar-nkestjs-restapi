import { IMongoloquentSchema, IMongoloquentSoftDelete, IMongoloquentTimestamps, Model } from "mongoloquent";
import { Comment } from "src/comments/comments.model";

export interface IPost extends IMongoloquentSchema, IMongoloquentTimestamps, IMongoloquentSoftDelete {
    title: string;
    description: string;
}

export class Post extends Model<IPost>{
    public static $schema: IPost;
    protected $collection: string = `posts`;

    public comments(){
        return this.hasMany(Comment, `postId`, `_id`)
    }
}