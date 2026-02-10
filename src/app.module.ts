import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongoloquentModule } from '@mongoloquent/nestjs';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    MongoloquentModule.forRoot({
      name: `default`,
      connection: `mongodb://127.0.0.1/`,
      database: `nestjs_resapi`,
      global: true

    }),
    PostsModule,
    CommentsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
