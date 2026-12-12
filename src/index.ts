import {
  AppWrapperRoute,
  defineWebApplication,
  type ApplicationInformation
} from '@opencloud-eu/web-pkg'
import '@opencloud-eu/extension-sdk/tailwind.css'
import { RouteRecordRaw } from 'vue-router'
import { useGettext } from 'vue3-gettext'
import App from './App.vue'

export const applicationId = 'office-viewer'

export default defineWebApplication({
  setup() {
    const { $gettext } = useGettext()

    const routes: RouteRecordRaw[] = [
      {
        path: '/:driveAliasAndItem(.*)?',
        name: applicationId,
        component: AppWrapperRoute(App, {
          applicationId,
          fileContentOptions: { responseType: 'arraybuffer' },
          // Viewer only - nothing here may ever write back into the file.
          disableAutoSave: true
        }),
        meta: {
          authContext: 'hybrid',
          title: $gettext('Word Viewer'),
          patchCleanPath: true
        }
      }
    ]

    const appInfo: ApplicationInformation = {
      id: applicationId,
      name: $gettext('Word Viewer'),
      icon: 'file-text-line',
      color: '#2b579a',
      // Makes this app the opener for .docx files in the files view.
      extensions: [
        {
          extension: 'docx',
          mimeType:
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          routeName: applicationId,
          icon: { name: 'file-text-line', fillType: 'fill' }
        }
      ]
    }

    return {
      appInfo,
      routes
    }
  }
})