# Image Asset Management Issues & Fix Plan

## Executive Summary

The Soléi travel platform has **multiple structural issues** in its image asset management system that cause broken images and synchronization problems. This document outlines the root causes and provides a comprehensive fix plan.

## Current System Analysis

### 1. **Dual Asset Management Systems (Root Cause)**

The application currently operates **TWO separate asset systems**:

- **`/uploads` Directory**: For dynamically uploaded files via Multer
- **`/attached_assets` Directory**: For pre-attached static assets

**Files Located:**
- `server/routes.ts` (lines 112-144): Multer configuration for `/uploads`
- `server/index.ts` (line 11): Express static serving for `/attached_assets`

### 2. **Inconsistent Image Reference Patterns**

**Pattern A - Direct String Paths:**
```typescript
// Example from experiences-section.tsx
src="/attached_assets/solie royal-_1758409345569.png"
```

**Pattern B - ES6 Import Statements:**
```typescript
// Example from desert-breathwork-meditation.tsx
import coverImage from "@assets/cover_1753577650258.jpg";
<img src={coverImage} />
```

### 3. **Unicode Normalization Issues**

**Critical Finding:** Filenames containing "Soléi" use different Unicode compositions:

**File System Reality:**
```
Soléi salt sanctuary_1758407426887.jpeg  (é = combining accent)
Soléi-old -own_1758456189289.jpg         (é = combining accent) 
solie royal-_1758409345569.png           (é = precomposed)
```

**Code References:**
```typescript
// May not match actual filesystem due to Unicode differences
src="/attached_assets/Soléi-salt-sanctuary_1758455440419.jpeg"
```

### 4. **Vite Configuration Discrepancies**

**Development Mode:**
- Vite serves assets via `@assets` alias pointing to `attached_assets/`
- Assets accessed through Vite's development middleware

**Production Mode:**  
- Static files served from `dist/public` directory
- `attached_assets/` served separately by Express
- **Potential missing asset inclusion in build process**

### 5. **Filename Inconsistencies**

**Discovered Variations:**
- `solie royal_1758407426888.png` ✅ (exists)
- `solie royal-_1758409345569.png` ✅ (exists) 
- `Soléi-old -own_1758456189289.jpg` ✅ (exists)
- Various timestamp-appended filenames causing confusion

## Structural Issues Identified

### **Issue #1: Path Resolution Conflicts**
- Vite alias `@assets` vs direct `/attached_assets/` paths
- Different resolution mechanisms in dev vs production

### **Issue #2: Asset Build Exclusion**
- `attached_assets/` not guaranteed to be included in production builds
- Vite configuration doesn't explicitly handle these static assets

### **Issue #3: Unicode Filename Handling**
- Filesystem stores files with one Unicode normalization
- Code references use different normalization
- Results in 404 errors for seemingly identical paths

### **Issue #4: No Centralized Asset Management**
- No single source of truth for asset paths
- Manual string concatenation prone to errors
- No validation of asset existence

## Comprehensive Fix Plan

### **Phase 1: Immediate Stabilization (Priority: Critical)**

#### 1.1 Standardize Asset Reference Pattern
**Target Files:**
- `client/src/components/experiences-section.tsx`
- `client/src/components/destinations-overview.tsx`
- `client/src/components/visual-journey-gallery.tsx`

**Action:**
```typescript
// Replace all direct string paths with ES6 imports
// BEFORE:
src="/attached_assets/solie royal-_1758409345569.png"

// AFTER:
import royaleImage from "@assets/solie royal-_1758409345569.png";
<img src={royaleImage} />
```

#### 1.2 Fix Unicode Normalization
**Immediate Fix:**
- Rename problematic files to ASCII-only equivalents
- Update all references to use consistent naming

**Example Renames:**
```bash
# Rename files to ASCII-safe names
"Soléi salt sanctuary_*.jpeg" → "solei-salt-sanctuary.jpeg"
"Soléi-old -own_*.jpg" → "solei-old-town.jpg"
"solie royal-_*.png" → "solei-royale.png"
```

### **Phase 2: Asset System Unification (Priority: High)**

#### 2.1 Consolidate Asset Directories
**Strategy:**
- Move all `/uploads` dynamic assets to subdirectory of `/attached_assets`
- Single Express static serving configuration
- Unified Vite alias handling

**File Changes:**
```typescript
// server/index.ts - Update to single static serving
app.use('/assets', express.static(path.resolve(process.cwd(), 'attached_assets')));

// vite.config.ts - Update alias
"@assets": path.resolve(import.meta.dirname, "attached_assets")
```

#### 2.2 Create Asset Registry System
**New File:** `shared/assets.ts`
```typescript
// Centralized asset path management
export const ASSETS = {
  ecolodges: {
    saltSanctuary: "/assets/solei-salt-sanctuary.jpeg",
    royale: "/assets/solei-royale.png", 
    oldTown: "/assets/solei-old-town.jpg"
  },
  // ... other categories
} as const;
```

### **Phase 3: Build System Enhancement (Priority: Medium)**

#### 3.1 Vite Asset Handling
**File:** `vite.config.ts`
```typescript
export default defineConfig({
  // Ensure attached_assets are included in build
  publicDir: path.resolve(import.meta.dirname, "attached_assets"),
  build: {
    copyPublicDir: true,
    rollupOptions: {
      external: [],
      output: {
        assetFileNames: 'assets/[name].[hash][extname]'
      }
    }
  }
});
```

#### 3.2 Production Asset Verification
**New Script:** `package.json`
```json
{
  "scripts": {
    "verify-assets": "node scripts/verify-assets.js",
    "build": "npm run verify-assets && vite build"
  }
}
```

### **Phase 4: Long-term Optimization (Priority: Low)**

#### 4.1 Asset Optimization Pipeline
- Implement automatic image optimization (WebP conversion)
- Add lazy loading validation
- Create asset preloading strategy

#### 4.2 CDN Integration Planning
- Prepare asset structure for CDN deployment
- Implement asset versioning strategy

## Implementation Timeline

### **Week 1: Critical Fixes**
- [ ] Fix Unicode normalization issues
- [ ] Standardize asset reference patterns
- [ ] Verify all current image paths

### **Week 2: System Unification**  
- [ ] Consolidate asset directories
- [ ] Implement asset registry system
- [ ] Update Vite configuration

### **Week 3: Build Enhancement**
- [ ] Enhance production build process
- [ ] Add asset verification scripts
- [ ] Test production deployment

### **Week 4: Validation & Documentation**
- [ ] Comprehensive testing
- [ ] Performance optimization
- [ ] Update development guidelines

## Risk Assessment

### **High Risk:**
- Unicode normalization fixes may require database updates
- Asset path changes could break existing functionality

### **Medium Risk:**
- Build process changes may affect deployment
- Performance impact during transition

### **Low Risk:**
- Long-term optimizations
- CDN integration preparation

## Success Metrics

1. **Zero 404 errors** for image assets
2. **Consistent asset loading** between dev and production
3. **Single asset reference pattern** across codebase
4. **ASCII-only filenames** for maximum compatibility
5. **Automated asset verification** in build process

---

**Next Actions:**
1. Begin with Unicode normalization fixes in experiences-section.tsx
2. Test asset loading in both development and production modes
3. Implement asset registry system for centralized management
4. Monitor for any regressions during implementation