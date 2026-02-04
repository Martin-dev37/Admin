import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MessageSquare, Mail, CheckCircle, Loader2, Phone } from 'lucide-react';
import { format } from 'date-fns';

interface Contact {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setContacts(data || []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (contact: Contact) => {
    if (contact.is_read) return;
    
    try {
      await supabase
        .from('contacts')
        .update({ is_read: true })
        .eq('id', contact.id);

      setContacts(prev =>
        prev.map(c => (c.id === contact.id ? { ...c, is_read: true } : c))
      );
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const openContact = (contact: Contact) => {
    setSelectedContact(contact);
    markAsRead(contact);
  };

  const unreadCount = contacts.filter(c => !c.is_read).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif font-semibold">Contact Submissions</h1>
        <p className="text-muted-foreground mt-1">
          Messages submitted through the website contact form
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Messages
              </CardTitle>
              {unreadCount > 0 && (
                <Badge>{unreadCount} unread</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {contacts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No contact submissions yet
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts.map((contact) => (
                    <TableRow
                      key={contact.id}
                      className={`cursor-pointer hover:bg-muted/50 ${
                        selectedContact?.id === contact.id ? 'bg-muted' : ''
                      } ${!contact.is_read ? 'font-medium' : ''}`}
                      onClick={() => openContact(contact)}
                    >
                      <TableCell>
                        <div>
                          <div className={!contact.is_read ? 'font-semibold' : ''}>
                            {contact.full_name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {contact.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{contact.subject || 'No subject'}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {format(new Date(contact.created_at), 'MMM d, h:mm a')}
                      </TableCell>
                      <TableCell>
                        {contact.is_read ? (
                          <CheckCircle className="h-4 w-4 text-success" />
                        ) : (
                          <Badge variant="secondary">New</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Contact Detail */}
        <Card>
          <CardHeader>
            <CardTitle>Message Detail</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedContact ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">From</label>
                  <p className="font-medium">{selectedContact.full_name}</p>
                  <p className="text-sm text-muted-foreground">{selectedContact.email}</p>
                </div>
                
                {selectedContact.company && (
                  <div>
                    <label className="text-sm text-muted-foreground">Company</label>
                    <p>{selectedContact.company}</p>
                  </div>
                )}

                {selectedContact.phone && (
                  <div>
                    <label className="text-sm text-muted-foreground">Phone</label>
                    <p>{selectedContact.phone}</p>
                  </div>
                )}
                
                {selectedContact.subject && (
                  <div>
                    <label className="text-sm text-muted-foreground">Subject</label>
                    <p>{selectedContact.subject}</p>
                  </div>
                )}
                
                <div>
                  <label className="text-sm text-muted-foreground">Message</label>
                  <p className="whitespace-pre-wrap mt-1">{selectedContact.message}</p>
                </div>
                
                <div>
                  <label className="text-sm text-muted-foreground">Received</label>
                  <p>{format(new Date(selectedContact.created_at), 'MMMM d, yyyy h:mm a')}</p>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" asChild>
                    <a href={`mailto:${selectedContact.email}`}>
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </a>
                  </Button>
                  {selectedContact.phone && (
                    <Button variant="outline" className="flex-1" asChild>
                      <a href={`tel:${selectedContact.phone}`}>
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Select a message to view details
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
