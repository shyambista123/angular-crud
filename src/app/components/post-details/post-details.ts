import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-post-details',
  imports: [RouterLink],
  templateUrl: './post-details.html'
})
export class PostDetails {
  post!: Post;

  private service = inject(PostService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.params.subscribe((param) => {
      this.service.getPostById(param['id']).subscribe((data) => {
        this.post = data
        console.log(this.post)
      });
    })
  }
}
