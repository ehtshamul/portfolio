<div align="center">

# Ehtsham Ul Haq

**Librarian · Library Systems & Automation · Digital Repositories**

[![Email](https://img.shields.io/badge/Email-etheshamulhaq.librarian%40gmail.com-B87333?style=flat-square&logo=gmail&logoColor=white)](mailto:etheshamulhaq.librarian@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-ehtshamul-181717?style=flat-square&logo=github)](https://github.com/ehtshamul)
[![Location](https://img.shields.io/badge/Location-Rawalpindi%2C%20Pakistan-6b7280?style=flat-square&logo=googlemaps&logoColor=white)](#contact)
[![Résumé](https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-B87333?style=flat-square&logo=adobeacrobatreader&logoColor=white)](public/documents/Ehtsham_Ul_Haq_Resume.pdf)

*Information Management graduate from the University of the Punjab, Lahore - blending traditional library services with modern digital technology: Koha, DSpace, cataloguing and web development.*

</div>

---

## About this repository

This is my personal portfolio website - a single-page Next.js application that presents my work across library systems, digital repositories, cataloguing & metadata, and web development. All content is driven from a single data file, so the site stays easy to maintain while the interface focuses on readable, accessible information presentation.

## What I do

| Area | Focus | Tools |
| --- | --- | --- |
| **Library automation** | Koha LMS configuration, OPAC customisation, circulation workflows | Koha, OPAC, MySQL, Linux |
| **Cataloguing & metadata** | MARC21 records, DDC classification, AACR2/RDA, subject headings | MARC21, DDC, RDA |
| **Digital repositories** | Institutional repositories, digital collections, digitisation | DSpace, Calibre-Web, PostgreSQL, Solr |
| **Web development** | Library websites and information platforms | Next.js, React, MERN, WordPress |
| **Research support** | Reference services and information retrieval | PubMed, JSTOR, IEEE Xplore |

## Featured projects

### 01 · Koha Library Management System
Hands-on configuration of the Koha LMS: core modules, OPAC customisation and circulation rules - including experiments with local AI-assisted workflows inside a library system.
`Koha` `OPAC` `MySQL` `Linux`

### 02 · DSpace Institutional Repository
A DSpace 10 repository environment for digital collections and institutional information access - metadata, access configuration and repository workflows.
`DSpace 10` `Angular` `Java` `PostgreSQL` `Solr` `Tomcat` `Node.js` `Maven`

### 03 · Punjab University Press Club Website
Website for the University of the Punjab Press Club, focused on site structure, information presentation and a clear, responsive user experience.
`Web Development` `Information Architecture` `UX`

### 04 · Digital Library & Calibre-Web
Browser-based access to a digital catalogue: e-book metadata across EPUB, PDF and MOBI, organised and served through Calibre and Calibre-Web.
`Calibre` `Calibre-Web` `MySQL` `Ubuntu`

## Experience & education

**Library & Information Management Intern** - University of Engineering and Technology (UET), Lahore · *Jan 2026 – Apr 2026*
Cataloguing, classification and shelving; circulation desk operations; patron support for resource searches and reference queries.

**Librarian Intern** - Foundation University (FUSST), Islamabad · *Aug 2026 – present*
Cataloguing and record-keeping; collection and reading-area organisation; student support for digital library services and document scanning.

**BS Information Management** - University of the Punjab, Lahore · *2022 – 2026*
Preceded by F.A. (Information Technology), BISE Gujranwala (2021) and Matriculation (Science), BISE Gujranwala (2019).

**Certifications:** Koha Training (PASTIC) · OPAC Training (University of the Punjab) · Google Project Management (Coursera) · IBM JavaScript (Coursera) · Google IT Support (Coursera, in progress)

**Languages:** English · Urdu · Punjabi

## The portfolio site

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis · Lucide icons

**Highlights**
- Gooey navigation, preloader and scroll-progress rail with active-section tracking
- Masked text reveals, animated counters, orbit rings and a pinned 3D particle scene
- Scroll-driven project stage with a keyboard-accessible lightbox (Esc / ← / →)
- A local "Shelf Assistant" Q&A demo that answers only from the site's own content
- Fully responsive; animations respect `prefers-reduced-motion`
- Lighthouse (production build): **Accessibility 100 · Best Practices 100 · SEO 100**

### Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm start
npm run lint       # TypeScript strict check
```

### Structure

```
src/
  app/                 layout, page, global theme, favicon, 404 page
  components/          hero, skills, sections, ui primitives, nav, preloader
  data/site.ts         single source of truth for all content
public/                portrait, CV, tech icons, project artwork
scripts/               image optimisation utilities
```

### Updating content

Everything user-facing lives in `src/data/site.ts` - profile, skills, projects, internships, education, certifications, spotlight cards and contact details. Nothing personal is hardcoded in components.

## Contact

**Email:** [etheshamulhaq.librarian@gmail.com](mailto:etheshamulhaq.librarian@gmail.com)
**Location:** Rawalpindi, Pakistan

Available for full-time opportunities, internships and collaborations in library systems, automation, digitisation and web development.
