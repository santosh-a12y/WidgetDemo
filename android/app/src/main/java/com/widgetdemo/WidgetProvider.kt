package com.widgetdemo

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.SharedPreferences
import android.widget.RemoteViews

class WidgetProvider : AppWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            val sharedPref: SharedPreferences = context.getSharedPreferences("DATA", Context.MODE_PRIVATE)
            val appData = sharedPref.getString("appData", "No input yet")

            val views = RemoteViews(context.packageName, R.layout.widget_layout)
            views.setTextViewText(R.id.widget_text, appData)
            
            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}
