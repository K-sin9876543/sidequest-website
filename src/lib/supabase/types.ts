export type Database = {
  public: {
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Tables: {
      email_signups: {
        Row: {
          id: string;
          name: string;
          school: string;
          phone: string | null;
          email: string;
          instagram: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          school: string;
          phone?: string | null;
          email: string;
          instagram?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["email_signups"]["Insert"]>;
        Relationships: [];
      };
      chapter_applications: {
        Row: {
          id: string;
          full_name: string;
          school: string;
          year: string | null;
          instagram: string | null;
          phone: string | null;
          email: string;
          involvement: string | null;
          experience: string | null;
          why: string | null;
          has_team: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          school: string;
          year?: string | null;
          instagram?: string | null;
          phone?: string | null;
          email: string;
          involvement?: string | null;
          experience?: string | null;
          why?: string | null;
          has_team?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["chapter_applications"]["Insert"]>;
        Relationships: [];
      };
      team_applications: {
        Row: {
          id: string;
          name: string;
          school: string;
          year: string | null;
          role: string;
          instagram: string | null;
          phone: string | null;
          email: string;
          experience: string | null;
          availability: string | null;
          why: string | null;
          portfolio_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          school: string;
          year?: string | null;
          role: string;
          instagram?: string | null;
          phone?: string | null;
          email: string;
          experience?: string | null;
          availability?: string | null;
          why?: string | null;
          portfolio_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["team_applications"]["Insert"]>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          instagram: string | null;
          reason: string;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          instagram?: string | null;
          reason: string;
          message: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["contact_messages"]["Insert"]>;
        Relationships: [];
      };
    };
  };
};
