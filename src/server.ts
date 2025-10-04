import app from './server/app';
import { devConfig } from './config/development';

const PORT = devConfig.port;
const HOST = devConfig.host;

app.listen(PORT, HOST, () => {
  console.log(`🚀 Jost Watches Zid Theme Development Server`);
  console.log(`📍 Server running at http://${HOST}:${PORT}`);
  console.log(`🎨 Theme path: ${devConfig.themePath}`);
  console.log(`🔄 Hot reload: ${devConfig.hotReload ? 'enabled' : 'disabled'}`);
  console.log(`\n📱 Available routes:`);
  console.log(`   • Home: http://${HOST}:${PORT}/`);
  console.log(`   • Products: http://${HOST}:${PORT}/products`);
  console.log(`   • Product: http://${HOST}:${PORT}/product`);
  console.log(`   • Cart: http://${HOST}:${PORT}/cart`);
  console.log(`   • Policy: http://${HOST}:${PORT}/pages/policy`);
  console.log(`\n🔧 API endpoints:`);
  console.log(`   • Products: http://${HOST}:${PORT}/api/products`);
  console.log(`   • Categories: http://${HOST}:${PORT}/api/categories`);
  console.log(`   • Store: http://${HOST}:${PORT}/api/store`);
  console.log(`\n✨ Happy coding!`);
});
