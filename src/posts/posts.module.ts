import { MongoloquentModule } from '@mongoloquent/nestjs';
import { Module } from '@nestjs/common';
import { Post } from './posts.model';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';

@Module({
    imports: [MongoloquentModule.forFeature([Post])],
    providers: [PostsService],
    controllers: [PostsController],
    exports: [MongoloquentModule]
})
export class PostsModule {}
