# Commands to Run the Project

## Single Command to Run Everything

The simplest way to run the entire system is with one command:

```bash
npm run run:all
```

This will start all three Angular projects in parallel:
- Shell (Host) on port 4200
- Product (Remote) on port 4201  
- Account/Orders (Remote) on port 4202

## What This Does

The `npm run run:all` command executes:
```bash
concurrently "ng serve shell --port 4200" "ng serve product --port 4201" "ng serve account --port 4202"
```

This uses the `concurrently` package to run all three Angular dev servers at the same time.

## Step-by-Step Execution

1. **Open Terminal** in the project root directory:
   ```
   D:\micro-frontend-test\hello-mfe\mfe-demo>
   ```

2. **First ensure dependencies are installed** (if not already):
   ```bash
   npm install
   ```

3. **Build the shared library**:
   ```bash
   ng build shared-ui
   ```

4. **Run all projects**:
   ```bash
   npm run run:all
   ```

5. **Open browser** and navigate to:
   ```
   http://localhost:4200
   ```

## Expected Output

After running `npm run run:all`, you should see output like:

```
[shell]  ✔ Compiled successfully.
[product] ✔ Compiled successfully.
[account] ✔ Compiled successfully.
```

And then each will show:
```
[shell]  NG Live Development Server is listening on localhost:4200...
[product] NG Live Development Server is listening on localhost:4201...
[account] NG Live Development Server is listening on localhost:4202...
```

## Accessing the Application

1. **Home Page**: http://localhost:4200
2. **Products Page** (Click "Products" nav): http://localhost:4200/products
   - Shows product catalog
   - Allows adding items to cart
   - Uses Angular Signals for state management
3. **Orders Page** (Click "Orders" nav): http://localhost:4200/orders
   - Shows cart items
   - Allows quantity adjustment
   - Can place orders

## Troubleshooting

### Ports Already in Use

If you get errors about ports being in use, run this in PowerShell:

```powershell
# Kill all node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait a few seconds
Start-Sleep -Seconds 3

# Then run the projects again
npm run run:all
```

Or use this batch file (Windows Command Prompt):

```bash
run-all-projects.bat
```

### Remotes Not Loading (404 Errors)

If you see errors like "Failed to fetch remoteEntry.js":

1. Verify all three projects are showing "Compiled successfully"
2. Check browser console (F12) for error messages
3. Ensure ports 4200, 4201, 4202 are not blocked by firewall
4. Try clearing browser cache (Ctrl+Shift+Delete)

### Cart Not Updating Between Pages

The cart uses Angular Signals from `SharedUiService`. To verify it's working:

1. Add a product to cart on Products page
2. Check the cart summary shows updated count and total
3. Navigate to Orders page
4. The items should appear in the table

If items don't appear:
1. Check browser console for errors
2. Verify SharedUiService is imported from 'shared-ui'
3. Make sure CartItem interface is exported correctly

## Individual Project Commands

If you need to run projects individually:

**Shell only:**
```bash
ng serve shell --port 4200
```

**Product only:**
```bash
ng serve product --port 4201
```

**Account only:**
```bash
ng serve account --port 4202
```

## Building for Production

To build all projects for deployment:

```bash
ng build shell --configuration production
ng build product --configuration production
ng build account --configuration production
ng build shared-ui --configuration production
```

The built files will be in `dist/` directory.

