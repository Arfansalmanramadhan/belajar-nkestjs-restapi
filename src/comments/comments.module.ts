import { MongoloquentModule } from '@mongoloquent/nestjs';
import { Module } from '@nestjs/common';
import { Comment } from './comments.model';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { PostsModule } from 'src/posts/posts.module';

@Module({
    imports: [MongoloquentModule.forFeature([Comment]), PostsModule],
    providers: [CommentsService],
    controllers: [CommentsController]
})
export class CommentsModule {}
