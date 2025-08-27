# Job Application Tracker - Test Cases

## Test Case 1: Dashboard Functionality
### Test Steps:
1. Navigate to the dashboard (/)
2. Verify the header shows "Job Application Tracker" with navigation
3. Check statistics cards display correctly (Total, Applied, Interviewing, Offers)
4. Verify "Add New Job" button is present
5. Test search functionality with company/job title
6. Test status filter dropdown
7. Verify export/import buttons are present

### Expected Results:
- Dashboard loads with responsive layout
- Statistics show correct counts
- Search filters jobs in real-time
- Status filter works properly
- Import/Export buttons are functional

## Test Case 2: Add Job Application
### Test Steps:
1. Click "Add New Job" or navigate to /add
2. Fill out form with valid data:
   - Company Name: "Google"
   - Job Title: "Software Engineer"
   - Status: "Applied"
   - Application Date: Today's date
   - Notes: "Applied through LinkedIn"
3. Submit form
4. Verify redirect to dashboard
5. Check new job appears in list

### Expected Results:
- Form validates required fields
- Success toast appears
- Redirects to dashboard
- New job visible in dashboard
- Data persists in localStorage

## Test Case 3: Job Details View/Edit/Delete
### Test Steps:
1. Click on a job card from dashboard
2. Verify job details page loads with all information
3. Click "Edit" button
4. Modify job information
5. Save changes
6. Test delete functionality with confirmation

### Expected Results:
- Details page shows complete job information
- Edit mode allows modification of all fields
- Changes save successfully with toast notification
- Delete confirmation dialog appears
- Deletion removes job from list

## Test Case 4: Search and Filter
### Test Steps:
1. Add multiple jobs with different statuses
2. Test search by company name
3. Test search by job title
4. Test status filtering for each status
5. Combine search and filter

### Expected Results:
- Search works for both company and job title
- Status filter shows correct jobs
- Combined filters work properly
- Results update in real-time

## Test Case 5: Export/Import Functionality
### Test Steps:
1. Add several job applications
2. Click "Export" button
3. Verify JSON file downloads
4. Clear all data (or use different browser/incognito)
5. Import the JSON file
6. Verify all jobs restored

### Expected Results:
- Export creates valid JSON file
- Import successfully restores data
- All job information preserved
- Toast notifications for success/error

## Test Case 6: Responsive Design
### Test Steps:
1. Test on desktop (1920x1080)
2. Test on tablet (768px width)
3. Test on mobile (375px width)
4. Verify all functionality works on each size

### Expected Results:
- Layout adapts to different screen sizes
- Mobile navigation works properly
- All features accessible on mobile
- Touch interactions work smoothly

## Test Case 7: Data Persistence
### Test Steps:
1. Add multiple job applications
2. Refresh the page
3. Close and reopen browser
4. Verify data persists

### Expected Results:
- All data remains after refresh
- localStorage maintains job data
- No data loss between sessions

## Test Case 8: Form Validation
### Test Steps:
1. Try to submit empty form
2. Test invalid dates (future dates)
3. Test required field validation
4. Test form error states

### Expected Results:
- Required field errors display
- Future dates rejected
- Form prevents submission with errors
- Error messages clear when fixed

## Test Case 9: Edge Cases
### Test Steps:
1. Test with very long company/job names
2. Test with special characters in notes
3. Test with maximum notes length
4. Test import with invalid JSON

### Expected Results:
- Long text truncates properly
- Special characters handled correctly
- Form handles large text inputs
- Invalid JSON import shows error

## Test Case 10: User Experience
### Test Steps:
1. Complete full user journey (add → view → edit → delete)
2. Test keyboard navigation
3. Verify loading states and feedback
4. Check accessibility features

### Expected Results:
- Smooth user flow
- Keyboard navigation works
- Visual feedback for all actions
- Accessible to screen readers