import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect('/sign-in');
  }

  /**
   * I added the feedback feature to the header component to have it available throughout the app. 
   */
  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full h-full flex flex-col items-center justify-center gap-4">
          <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome 👋
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-md text-lg">
            There's a button in the header — give it a click to try out the feature!
          </p>
        </div>
      </div>
    </div>
  );
}
