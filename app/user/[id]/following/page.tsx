'use client';
import { UserLayout, ProtectedLayout } from '@components/layout/common-layout';
import { MainLayout } from '@components/layout/main-layout';
import { UserDataLayout } from '@components/layout/user-data-layout';
import { UserFollowLayout } from '@components/layout/user-follow-layout';
import { UserFollow } from '@components/user/user-follow';

export default function UserFollowing() {
  return (
    <ProtectedLayout>
      <MainLayout>
        <UserLayout>
          <UserDataLayout>
            <UserFollowLayout>
              <UserFollow type='following' />
            </UserFollowLayout>
          </UserDataLayout>
        </UserLayout>
      </MainLayout>
    </ProtectedLayout>
  );
}
