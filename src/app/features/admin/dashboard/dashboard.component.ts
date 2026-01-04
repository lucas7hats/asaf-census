import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MemberService } from '../../../core/services/member.service';
import { PostService } from '../../../core/services/post.service';
import { Member } from '../../../core/models/member.model';
import { Post } from '../../../core/models/post.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private memberService = inject(MemberService);
  private postService = inject(PostService);

  stats$ = this.memberService.stats$;
  recentMembers: Member[] = [];
  topPosts: { titre: string; count: number }[] = [];

  ngOnInit(): void {
    this.memberService.loadMembers();
    this.postService.loadPosts();

    this.memberService.members$.subscribe(members => {
      this.recentMembers = members.slice(0, 5);
    });

    this.postService.asafPosts$.subscribe(posts => {
      const postCounts = this.countMembersByPost(posts);
      this.topPosts = postCounts.sort((a, b) => b.count - a.count).slice(0, 5);
    });
  }

  private countMembersByPost(posts: Post[]): { titre: string; count: number }[] {
    // Cette fonction sera complétée avec les données réelles
    return posts.map(p => ({ titre: p.titre, count: 0 }));
  }
}
