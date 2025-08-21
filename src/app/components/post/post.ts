import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-post',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './post.html'
})
export class PostComponent {
  postAddForm!: FormGroup;
  postUpdateForm!: FormGroup;
  posts: Post[] = [];

  private formBuilder = inject(FormBuilder);
  private service = inject(PostService);

  ngOnInit(): void {
    this.getAllPosts();
    this.postAddForm = this.formBuilder.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    });

    this.postUpdateForm = this.formBuilder.group({
      title: ['', Validators.required],
      body: ['', Validators.required]
    })
  }

  getAllPosts() {
    this.service.getPosts().subscribe((data) => {
      this.posts = data;
      this.service.updatePostCount(this.posts.length);
    })
  }

  addNewPost(post: Post) {
    this.service.addPost(post).subscribe((data) => {
      if (data) {
        this.service.updatePostCount(this.posts.length + 1);
        this.getAllPosts();

        this.closeAddPostModal();
      }
    })
  }

  deletePost(id: number | string) {
    this.service.deletePost(id).subscribe((data) => {
      if (data) {
        this.service.updatePostCount(this.posts.length + 1);
        this.getAllPosts();
      }
    })
  }

  selectedPostForUpdate!: Post;
  showPopUpForUpdatePost(id: string | number) {
  this.service.getPostById(id).subscribe((data) => {
    this.selectedPostForUpdate = data;
    this.postUpdateForm.patchValue(data);
  })
}


  updatePost(post: Post) {
    this.service.updatePost(post, this.selectedPostForUpdate.id).subscribe((data) => {
      if (data) {
        this.getAllPosts();
        this.closeUpdatePostModal();
      }
    })
  }


  // modal control flags
isAddPostModalOpen = false;
isUpdatePostModalOpen = false;

// open/close for Add Post modal
openAddPostModal() {
  this.isAddPostModalOpen = true;
}
closeAddPostModal() {
  this.isAddPostModalOpen = false;
  this.postAddForm.reset();
}

// open/close for Update Post modal
openUpdatePostModal(id: number | string) {
  this.service.getPostById(id).subscribe((data) => {
    this.selectedPostForUpdate = data;
    this.postUpdateForm.patchValue(data);
    this.isUpdatePostModalOpen = true;
  });
}
closeUpdatePostModal() {
  this.isUpdatePostModalOpen = false;
  this.postUpdateForm.reset();
}


}
