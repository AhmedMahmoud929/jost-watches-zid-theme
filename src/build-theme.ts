import * as fs from 'fs-extra';
import * as path from 'path';
import archiver from 'archiver';
import { BuildOptions } from './types';

const buildOptions: BuildOptions = {
  outputDir: './dist',
  themeName: 'jost-watches-theme',
  minify: false,
  sourceMaps: true
};

async function buildTheme(): Promise<void> {
  console.log('🏗️  Building Zid theme package...');
  
  const themePath = './themes/jost-watches-theme';
  const outputPath = path.join(buildOptions.outputDir, `${buildOptions.themeName}.zip`);
  
  try {
    // Ensure output directory exists
    await fs.ensureDir(buildOptions.outputDir);
    
    // Check if theme directory exists
    if (!await fs.pathExists(themePath)) {
      throw new Error(`Theme directory not found: ${themePath}`);
    }
    
    // Create ZIP archive
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });
    
    // Handle archive events
    output.on('close', () => {
      const sizeInKB = (archive.pointer() / 1024).toFixed(2);
      console.log(`✅ Theme package created successfully!`);
      console.log(`📦 File: ${outputPath}`);
      console.log(`📏 Size: ${sizeInKB} KB`);
      console.log(`🎉 Ready for upload to Zid platform!`);
    });
    
    archive.on('error', (err: any) => {
      throw err;
    });
    
    // Pipe archive data to the file
    archive.pipe(output);
    
    // Add theme files to archive
    archive.directory(themePath, buildOptions.themeName);
    
    // Finalize the archive
    await archive.finalize();
    
  } catch (error) {
    console.error('❌ Error building theme:', error);
    process.exit(1);
  }
}

// Run build if called directly
if (require.main === module) {
  buildTheme();
}

export { buildTheme };
