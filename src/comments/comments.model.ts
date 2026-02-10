import { ObjectId } from "mongodb";
import { IMongoloquentSchema, IMongoloquentTimestamps, Model } from "mongoloquent";
import { Post } from "src/posts/posts.model";

export interface IComment extends IMongoloquentSchema, IMongoloquentTimestamps {
    comment: string;
    postId: ObjectId;
}

export class Comment extends Model<IComment> {
    public static $schema: IComment;
    protected $collection: string = `commennts`;

    public post(){
        return this.belongsTo(Post, `postId`, `_id`)
    }
}