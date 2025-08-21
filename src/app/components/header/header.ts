import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class Header {
  postsCount = inject(PostService).postsCount;
}