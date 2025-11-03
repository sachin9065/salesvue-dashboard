'use client';
import { useMemo } from 'react';
import { collection, query } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

type UserProfile = {
    uid: string;
    email: string;
    displayName?: string;
    photoURL?: string;
    createdAt: { seconds: number, nanoseconds: number };
};

export default function CustomersPage() {
    const firestore = useFirestore();

    const usersCollection = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'users');
    }, [firestore]);

    const usersQuery = useMemoFirebase(() => {
        if (!usersCollection) return null;
        return query(usersCollection);
    }, [usersCollection]);

    const { data: users, isLoading } = useCollection<UserProfile>(usersQuery);

    const sortedUsers = useMemo(() => {
        if (!users) return [];
        return [...users].sort((a, b) => b.createdAt.seconds - a.createdAt.seconds);
    }, [users]);
    
    const getInitials = (name?: string, email?: string) => {
        if (name) {
            return name.split(' ').map(n => n[0]).join('').toUpperCase();
        }
        if (email) {
            return email.substring(0, 2).toUpperCase();
        }
        return 'U';
    }

    const renderContent = () => {
        if (isLoading) {
            return (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">Avatar</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Date Joined</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <TableRow key={i}>
                                <TableCell><Skeleton className="h-10 w-10 rounded-full" /></TableCell>
                                <TableCell>
                                    <Skeleton className="h-4 w-32 mb-1" />
                                    <Skeleton className="h-3 w-48" />
                                </TableCell>
                                <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                                <TableCell className="text-right"><Skeleton className="h-4 w-24 ml-auto" /></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            );
        }

        if (!users || users.length === 0) {
            return <p className="text-center text-muted-foreground py-8">No customers have signed up yet.</p>;
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Avatar</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Date Joined</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedUsers.map(user => (
                        <TableRow key={user.uid}>
                            <TableCell>
                                <Avatar>
                                    <AvatarImage src={user.photoURL} alt={user.displayName} />
                                    <AvatarFallback>{getInitials(user.displayName, user.email)}</AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell>
                                <div className="font-medium">{user.displayName || 'Anonymous User'}</div>
                                <div className="text-sm text-muted-foreground">{user.email}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant="secondary">Active</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {format(new Date(user.createdAt.seconds * 1000), 'MMM d, yyyy')}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <h1 className="text-2xl font-bold">Customers</h1>
                 {users && (
                    <div className="text-lg">
                        <span className="font-bold text-primary">{users.length}</span>
                        <span className="text-muted-foreground"> Total Customers</span>
                    </div>
                 )}
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Customer List</CardTitle>
                    <CardDescription>
                        A list of all users who have registered in the application.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {renderContent()}
                </CardContent>
            </Card>
        </div>
    );
}
