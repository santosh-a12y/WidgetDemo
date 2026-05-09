//
//  WidgetDemoWidgetBundle.swift
//  WidgetDemoWidget
//
//  Created by Santosh Yadav on 03/05/26.
//

import WidgetKit
import SwiftUI

@main
struct WidgetDemoWidgetBundle: WidgetBundle {
    var body: some Widget {
        WidgetDemoWidget()
        WidgetDemoWidgetControl()
        WidgetDemoWidgetLiveActivity()
    }
}
