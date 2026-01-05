import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MemberService } from '../../../core/services/member.service';
import { PostService } from '../../../core/services/post.service';
import { Member, MemberStats } from '../../../core/models/member.model';
import { Post } from '../../../core/models/post.model';
import { NgIconsModule } from '@ng-icons/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIconsModule],
  templateUrl: './dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private memberService = inject(MemberService);
  private postService = inject(PostService);

  stats$ = this.memberService.stats$;
  recentMembers: Member[] = [];
  topPosts: { titre: string; count: number }[] = [];
  countryStats: { name: string; value: number }[] = [];
  statusStats: { name: string; value: number }[] = [];

  ngOnInit(): void {
    this.memberService.loadMembers();
    this.postService.loadPosts();

    this.memberService.members$.subscribe(members => {
      this.recentMembers = members.slice(0, 5);
      this.topPosts = this.countMembersByPost(members);
    });

    this.stats$.subscribe(stats => {
      if (stats) {
        this.updateChartData(stats);
      }
    });
  }

  private countMembersByPost(members: Member[]): { titre: string; count: number }[] {
    const postCounts: { [key: string]: number } = {};

    members.forEach(member => {
      if (member.posteAsaf && member.posteAsaf.trim()) {
        postCounts[member.posteAsaf] = (postCounts[member.posteAsaf] || 0) + 1;
      }
    });

    return Object.entries(postCounts)
      .map(([titre, count]) => ({ titre, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }

  private updateChartData(stats: MemberStats): void {
    // Données pour le graphique des pays
    this.countryStats = Object.entries(stats.byCountry)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10); // Top 10 pays

    // Données pour le graphique des statuts
    this.statusStats = Object.entries(stats.byStatus)
      .map(([name, value]) => ({
        name: name === 'actif' ? 'Actif' : name === 'inactif' ? 'Inactif' : 'En attente',
        value
      }));
  }
}
