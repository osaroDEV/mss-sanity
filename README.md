# Michael Stevens Solicitors - Sanity Studio

This is the Sanity Studio for managing content for the Michael Stevens Solicitors website.

## Getting Started

1. **Install dependencies**
   ```bash
   cd sanity
   npm install
   ```

2. **Set up environment variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your Sanity project ID and dataset name

3. **Start the studio**
   ```bash
   npm run dev
   ```

4. **Access the studio**
   Open [http://localhost:3333](http://localhost:3333) in your browser

## Content Types

### Pages
- **Homepage**: Main landing page content including hero section, featured services, and testimonials
- **About Page**: Company information, history, values, and achievements
- **Contact Page**: Office locations, contact information, and emergency contacts

### Content
- **Services**: Legal services offered by the firm
- **Team Members**: Lawyer profiles with bios, qualifications, and specializations
- **Blog Posts**: News articles and legal updates
- **Testimonials**: Client testimonials and reviews

### Settings
- **Site Settings**: Global site configuration including contact info, social media, navigation, and SEO defaults

## Content Management

### Services
Each service includes:
- Title and description
- Icon and featured image
- Key features and practice areas
- Related team members
- SEO optimization

### Team Members
Each team member includes:
- Profile photo and biography
- Position and specializations
- Qualifications and experience
- Contact information
- Related services

### Blog Posts
Each blog post includes:
- Title, content, and featured image
- Author and publication date
- Categories and tags
- Related services
- SEO optimization

### Testimonials
Each testimonial includes:
- Client feedback and rating
- Client information and photo
- Related service
- Display order

## Deployment

To deploy the studio to Sanity's hosted platform:

```bash
npm run deploy
```

## Schema Structure

The content is organized into:
- **Documents**: Main content types (pages, services, team members, etc.)
- **Objects**: Reusable content blocks (SEO, contact info, addresses, etc.)

All content types include proper validation, preview configurations, and SEO fields where appropriate.