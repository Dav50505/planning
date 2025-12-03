# PermitFlow

**Permit Submittal Automation Platform for the Sacramento Region**

PermitFlow automates the permit submittal process for residential new builds and ADUs (Accessory Dwelling Units) across multiple jurisdictions in the Sacramento, California region.

![PermitFlow Dashboard](./docs/dashboard-preview.png)

## Features

- 🏗️ **Smart Requirements** - Auto-generated checklists based on jurisdiction + project type
- 📄 **AI Document Classification** - Automatically identify and categorize uploaded plans
- 📦 **One-Click Compilation** - Generate jurisdiction-ready submittal packages
- 🚀 **Portal Automation** - Submit applications directly to city/county portals
- 💬 **Comment Translation** - AI-powered plain English translations of plan review comments
- 📊 **Project Dashboard** - Track all projects across multiple jurisdictions

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Payments**: Stripe
- **AI**: OpenAI GPT-4
- **Automation**: Playwright (portal submissions)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- OpenAI API key
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/permitflow.git
   cd permitflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys and configuration values.

4. **Set up Supabase**
   
   Create a new Supabase project and run the migrations:
   ```bash
   # Install Supabase CLI
   npm install -g supabase
   
   # Link to your project
   supabase link --project-ref your-project-ref
   
   # Run migrations
   supabase db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Project Structure

```
permitflow/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Authentication pages
│   │   ├── api/               # API routes
│   │   ├── projects/          # Project management pages
│   │   └── ...
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Layout components
│   │   ├── documents/        # Document-related components
│   │   └── ...
│   ├── lib/                   # Utility functions & config
│   │   └── supabase/         # Supabase client setup
│   ├── stores/               # Zustand state management
│   ├── types/                # TypeScript type definitions
│   └── hooks/                # Custom React hooks
├── supabase/
│   └── migrations/           # Database migrations
├── public/                   # Static assets
└── ...
```

## Supported Jurisdictions

### Currently Supported (v1)

- City of Sacramento
- Sacramento County (unincorporated)
- City of Elk Grove
- City of Roseville
- City of Folsom
- City of Citrus Heights
- City of Rancho Cordova
- City of Rocklin
- Town of Loomis
- City of Placerville
- Placer County (unincorporated)
- And more...

### Project Types

- Detached ADUs
- Attached ADUs / JADUs
- New Single-Family Residences

## API Documentation

See [API.md](./docs/API.md) for detailed API documentation.

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Support

- 📧 Email: support@permitflow.com
- 📖 Documentation: [docs.permitflow.com](https://docs.permitflow.com)
- 💬 Discord: [Join our community](https://discord.gg/permitflow)

---

Built with ❤️ for the Sacramento design community
